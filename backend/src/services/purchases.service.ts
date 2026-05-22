import { getPool, sql } from '../config/db';
import type { AppError, CreateRawMaterialPurchaseDto, RawMaterialPurchase } from '../types';
import { createAppError, normalizeSqlError } from '../utils/sqlErrorHandler';

const PROCEDURE_NAME = 'AddRawMaterialPurchase';
const TRIGGER_NAME = 'trg_RawMaterialPurchases_AfterInsert';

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

const assertValidPurchase = (data: CreateRawMaterialPurchaseDto) => {
  if (Number(data.quantity) <= 0) {
    throw createAppError('Количество закупки должно быть больше нуля', 400);
  }

  if (Number(data.totalSum) <= 0) {
    throw createAppError('Сумма закупки должна быть больше нуля', 400);
  }
};

const fallbackCreate = async (data: CreateRawMaterialPurchaseDto) => {
  const pool = await getPool();
  const transaction = new sql.Transaction(pool);

  await transaction.begin();

  try {
    const stockTriggerExists = await triggerExists(transaction);
    const budgetResult = await new sql.Request(transaction)
      .input('total_sum', sql.Decimal(18, 2), data.totalSum)
      .query<{ amount: number }>('SELECT amount FROM Budget WITH (UPDLOCK, HOLDLOCK) WHERE id = 1');

    const budget = Number(budgetResult.recordset[0]?.amount ?? 0);

    if (budget < Number(data.totalSum)) {
      throw createAppError('Недостаточно средств в бюджете для закупки сырья', 400);
    }

    await new sql.Request(transaction)
      .input('raw_material_id', sql.Int, data.rawMaterialId)
      .input('quantity', sql.Decimal(18, 3), data.quantity)
      .input('total_sum', sql.Decimal(18, 2), data.totalSum)
      .input('purchase_date', sql.Date, data.purchaseDate)
      .input('employee_id', sql.Int, data.employeeId).query(`
        INSERT INTO RawMaterialPurchases (raw_material_id, quantity, total_sum, purchase_date, employee_id)
        VALUES (@raw_material_id, @quantity, @total_sum, @purchase_date, @employee_id)
      `);

    if (!stockTriggerExists) {
      await new sql.Request(transaction)
        .input('raw_material_id', sql.Int, data.rawMaterialId)
        .input('quantity', sql.Decimal(18, 3), data.quantity)
        .input('total_sum', sql.Decimal(18, 2), data.totalSum).query(`
          UPDATE RawMaterials
          SET quantity = quantity + @quantity,
              total_sum = total_sum + @total_sum
          WHERE id = @raw_material_id;

          UPDATE Budget
          SET amount = amount - @total_sum
          WHERE id = 1;
        `);
    }

    await transaction.commit();
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

export const purchasesService = {
  async getAll() {
    const pool = await getPool();
    const result = await pool.request().query<RawMaterialPurchase>(`
      SELECT
        rmp.id,
        rmp.raw_material_id AS rawMaterialId,
        rm.name AS rawMaterialName,
        rmp.quantity,
        rmp.total_sum AS totalSum,
        rmp.purchase_date AS purchaseDate,
        rmp.employee_id AS employeeId,
        e.full_name AS employeeName
      FROM RawMaterialPurchases rmp
      LEFT JOIN RawMaterials rm ON rmp.raw_material_id = rm.id
      LEFT JOIN Employees e ON rmp.employee_id = e.id
      ORDER BY rmp.purchase_date DESC, rmp.id DESC
    `);

    return result.recordset;
  },

  async getById(id: number) {
    const pool = await getPool();
    const result = await pool
      .request()
      .input('id', sql.Int, id)
      .query<RawMaterialPurchase>(`
        SELECT
          rmp.id,
          rmp.raw_material_id AS rawMaterialId,
          rm.name AS rawMaterialName,
          rmp.quantity,
          rmp.total_sum AS totalSum,
          rmp.purchase_date AS purchaseDate,
          rmp.employee_id AS employeeId,
          e.full_name AS employeeName
        FROM RawMaterialPurchases rmp
        LEFT JOIN RawMaterials rm ON rmp.raw_material_id = rm.id
        LEFT JOIN Employees e ON rmp.employee_id = e.id
        WHERE rmp.id = @id
      `);

    return result.recordset[0] ?? null;
  },

  async create(data: CreateRawMaterialPurchaseDto) {
    try {
      assertValidPurchase(data);
      const pool = await getPool();

      if (await procedureExists(pool)) {
        await pool
          .request()
          .input('raw_material_id', sql.Int, data.rawMaterialId)
          .input('quantity', sql.Decimal(18, 3), data.quantity)
          .input('total_sum', sql.Decimal(18, 2), data.totalSum)
          .input('purchase_date', sql.Date, data.purchaseDate)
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
