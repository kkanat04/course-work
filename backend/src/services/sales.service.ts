import { getPool, sql } from '../config/db';
import type { AppError, CreateProductSaleDto, ProductSale } from '../types';
import { createAppError, normalizeSqlError } from '../utils/sqlErrorHandler';

const PROCEDURE_NAME = 'AddProductSale';
const TRIGGER_NAME = 'trg_ProductSales_AfterInsert';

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

const assertValidSale = (data: CreateProductSaleDto) => {
  if (Number(data.quantity) <= 0) {
    throw createAppError('Количество продажи должно быть больше нуля', 400);
  }

  if (Number(data.totalSum) <= 0) {
    throw createAppError('Сумма продажи должна быть больше нуля', 400);
  }
};

const fallbackCreate = async (data: CreateProductSaleDto) => {
  const pool = await getPool();
  const transaction = new sql.Transaction(pool);

  await transaction.begin();

  try {
    const salesTriggerExists = await triggerExists(transaction);
    const productResult = await new sql.Request(transaction)
      .input('product_id', sql.Int, data.productId)
      .query<{ quantity: number; total_sum: number }>(
        'SELECT quantity, total_sum FROM Products WITH (UPDLOCK, HOLDLOCK) WHERE id = @product_id',
      );

    const product = productResult.recordset[0];

    if (!product || Number(product.quantity) < Number(data.quantity)) {
      throw createAppError('Недостаточно готовой продукции для продажи', 400);
    }

    const stockCost = Number(product.quantity) > 0 ? (Number(product.total_sum) / Number(product.quantity)) * Number(data.quantity) : 0;

    await new sql.Request(transaction)
      .input('product_id', sql.Int, data.productId)
      .input('quantity', sql.Decimal(18, 3), data.quantity)
      .input('total_sum', sql.Decimal(18, 2), data.totalSum)
      .input('sale_date', sql.Date, data.saleDate)
      .input('employee_id', sql.Int, data.employeeId).query(`
        INSERT INTO ProductSales (product_id, quantity, total_sum, sale_date, employee_id)
        VALUES (@product_id, @quantity, @total_sum, @sale_date, @employee_id)
      `);

    if (!salesTriggerExists) {
      await new sql.Request(transaction)
        .input('product_id', sql.Int, data.productId)
        .input('quantity', sql.Decimal(18, 3), data.quantity)
        .input('total_sum', sql.Decimal(18, 2), data.totalSum)
        .input('stock_cost', sql.Decimal(18, 2), stockCost).query(`
          UPDATE Products
          SET quantity = quantity - @quantity,
              total_sum = CASE
                WHEN quantity <= @quantity THEN 0
                ELSE total_sum - @stock_cost
              END
          WHERE id = @product_id;

          UPDATE Budget
          SET amount = amount + @total_sum
          WHERE id = 1;
        `);
    }

    await transaction.commit();
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

export const salesService = {
  async getAll() {
    const pool = await getPool();
    const result = await pool.request().query<ProductSale>(`
      SELECT
        ps.id,
        ps.product_id AS productId,
        p.name AS productName,
        ps.quantity,
        ps.total_sum AS totalSum,
        ps.sale_date AS saleDate,
        ps.employee_id AS employeeId,
        e.full_name AS employeeName
      FROM ProductSales ps
      LEFT JOIN Products p ON ps.product_id = p.id
      LEFT JOIN Employees e ON ps.employee_id = e.id
      ORDER BY ps.sale_date DESC, ps.id DESC
    `);

    return result.recordset;
  },

  async getById(id: number) {
    const pool = await getPool();
    const result = await pool
      .request()
      .input('id', sql.Int, id)
      .query<ProductSale>(`
        SELECT
          ps.id,
          ps.product_id AS productId,
          p.name AS productName,
          ps.quantity,
          ps.total_sum AS totalSum,
          ps.sale_date AS saleDate,
          ps.employee_id AS employeeId,
          e.full_name AS employeeName
        FROM ProductSales ps
        LEFT JOIN Products p ON ps.product_id = p.id
        LEFT JOIN Employees e ON ps.employee_id = e.id
        WHERE ps.id = @id
      `);

    return result.recordset[0] ?? null;
  },

  async create(data: CreateProductSaleDto) {
    try {
      assertValidSale(data);
      const pool = await getPool();

      if (await procedureExists(pool)) {
        await pool
          .request()
          .input('product_id', sql.Int, data.productId)
          .input('quantity', sql.Decimal(18, 3), data.quantity)
          .input('total_sum', sql.Decimal(18, 2), data.totalSum)
          .input('sale_date', sql.Date, data.saleDate)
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
