import { getPool, sql } from '../config/db';
import type { AppError, CreateProductManufacturingDto, ProductManufacturing } from '../types';
import { createAppError, normalizeSqlError } from '../utils/sqlErrorHandler';

const PROCEDURE_NAME = 'AddProductManufacturing';
const TRIGGER_NAME = 'trg_ProductManufacturing_AfterInsert';

const useProcedureFallback = () => process.env.USE_PROCEDURE_FALLBACK?.toLowerCase() === 'true';

const procedureExists = async (pool: sql.ConnectionPool) => {
  const result = await pool
    .request()
    .input('name', sql.NVarChar, PROCEDURE_NAME)
    .query<{ found: number }>('SELECT COUNT(*) AS found FROM sys.procedures WHERE name = @name');

  return result.recordset[0]?.found > 0;
};

const triggerExists = async (transaction: sql.Transaction) => {
  const result = await new sql.Request(transaction)
    .input('name', sql.NVarChar, TRIGGER_NAME)
    .query<{ found: number }>('SELECT COUNT(*) AS found FROM sys.triggers WHERE name = @name');

  return result.recordset[0]?.found > 0;
};

const assertValidManufacturing = (data: CreateProductManufacturingDto) => {
  if (Number(data.quantity) <= 0) {
    throw createAppError('Количество производства должно быть больше нуля', 400);
  }
};

const fallbackCreate = async (data: CreateProductManufacturingDto) => {
  const pool = await getPool();
  const transaction = new sql.Transaction(pool);

  await transaction.begin();

  try {
    const productionTriggerExists = await triggerExists(transaction);

    const recipeResult = await new sql.Request(transaction)
      .input('product_id', sql.Int, data.productId)
      .query<{ ingredientsCount: number }>(
        'SELECT COUNT(*) AS ingredientsCount FROM Ingredients WHERE product_id = @product_id',
      );

    if (Number(recipeResult.recordset[0]?.ingredientsCount ?? 0) === 0) {
      throw createAppError('Для продукции не задан состав ингредиентов', 400);
    }

    const stockResult = await new sql.Request(transaction)
      .input('product_id', sql.Int, data.productId)
      .input('quantity', sql.Decimal(18, 3), data.quantity).query<{ missingCount: number }>(`
        SELECT COUNT(*) AS missingCount
        FROM Ingredients ing
        INNER JOIN RawMaterials rm WITH (UPDLOCK, HOLDLOCK) ON rm.id = ing.raw_material_id
        WHERE ing.product_id = @product_id
          AND rm.quantity < ing.quantity * @quantity
      `);

    if (Number(stockResult.recordset[0]?.missingCount ?? 0) > 0) {
      throw createAppError('Недостаточно сырья для производства продукции', 400);
    }

    const costResult = await new sql.Request(transaction)
      .input('product_id', sql.Int, data.productId)
      .input('quantity', sql.Decimal(18, 3), data.quantity).query<{ productionCost: number }>(`
        SELECT
          COALESCE(SUM(
            CASE
              WHEN rm.quantity > 0 THEN (rm.total_sum / rm.quantity) * ing.quantity * @quantity
              ELSE 0
            END
          ), 0) AS productionCost
        FROM Ingredients ing
        INNER JOIN RawMaterials rm ON rm.id = ing.raw_material_id
        WHERE ing.product_id = @product_id
      `);

    const productionCost = Number(costResult.recordset[0]?.productionCost ?? 0);

    await new sql.Request(transaction)
      .input('product_id', sql.Int, data.productId)
      .input('quantity', sql.Decimal(18, 3), data.quantity)
      .input('manufacture_date', sql.Date, data.manufactureDate)
      .input('employee_id', sql.Int, data.employeeId).query(`
        INSERT INTO ProductManufacturing (product_id, quantity, manufacture_date, employee_id)
        VALUES (@product_id, @quantity, @manufacture_date, @employee_id)
      `);

    if (!productionTriggerExists) {
      await new sql.Request(transaction)
        .input('product_id', sql.Int, data.productId)
        .input('quantity', sql.Decimal(18, 3), data.quantity)
        .input('production_cost', sql.Decimal(18, 2), productionCost).query(`
          ;WITH RequiredMaterials AS (
            SELECT
              ing.raw_material_id,
              SUM(ing.quantity * @quantity) AS required_quantity
            FROM Ingredients ing
            WHERE ing.product_id = @product_id
            GROUP BY ing.raw_material_id
          )
          UPDATE rm
          SET
            rm.total_sum = CASE
              WHEN rm.quantity <= req.required_quantity THEN 0
              ELSE rm.total_sum - ((rm.total_sum / NULLIF(rm.quantity, 0)) * req.required_quantity)
            END,
            rm.quantity = rm.quantity - req.required_quantity
          FROM RawMaterials rm
          INNER JOIN RequiredMaterials req ON rm.id = req.raw_material_id;

          UPDATE Products
          SET quantity = quantity + @quantity,
              total_sum = total_sum + @production_cost
          WHERE id = @product_id;
        `);
    }

    await transaction.commit();
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

export const manufacturingService = {
  async getAll() {
    const pool = await getPool();
    const result = await pool.request().query<ProductManufacturing>(`
      SELECT
        pm.id,
        pm.product_id AS productId,
        p.name AS productName,
        pm.quantity,
        pm.manufacture_date AS manufactureDate,
        pm.employee_id AS employeeId,
        e.full_name AS employeeName
      FROM ProductManufacturing pm
      LEFT JOIN Products p ON pm.product_id = p.id
      LEFT JOIN Employees e ON pm.employee_id = e.id
      ORDER BY pm.manufacture_date DESC, pm.id DESC
    `);

    return result.recordset;
  },

  async getById(id: number) {
    const pool = await getPool();
    const result = await pool
      .request()
      .input('id', sql.Int, id)
      .query<ProductManufacturing>(`
        SELECT
          pm.id,
          pm.product_id AS productId,
          p.name AS productName,
          pm.quantity,
          pm.manufacture_date AS manufactureDate,
          pm.employee_id AS employeeId,
          e.full_name AS employeeName
        FROM ProductManufacturing pm
        LEFT JOIN Products p ON pm.product_id = p.id
        LEFT JOIN Employees e ON pm.employee_id = e.id
        WHERE pm.id = @id
      `);

    return result.recordset[0] ?? null;
  },

  async create(data: CreateProductManufacturingDto) {
    try {
      assertValidManufacturing(data);
      const pool = await getPool();

      if (await procedureExists(pool)) {
        await pool
          .request()
          .input('product_id', sql.Int, data.productId)
          .input('quantity', sql.Decimal(18, 3), data.quantity)
          .input('manufacture_date', sql.Date, data.manufactureDate)
          .input('employee_id', sql.Int, data.employeeId)
          .execute(PROCEDURE_NAME);
        return;
      }

      if (!useProcedureFallback()) {
        throw createAppError(`Хранимая процедура ${PROCEDURE_NAME} не найдена в SQL Server`, 500);
      }

      await fallbackCreate(data);
    } catch (error) {
      if ((error as AppError).statusCode) {
        throw error;
      }

      throw normalizeSqlError(error);
    }
  },
};
