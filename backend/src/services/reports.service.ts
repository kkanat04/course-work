import { getPool } from '../config/db';

export const reportsService = {
  async getDashboard() {
    const pool = await getPool();
    const result = await pool.request().query(`
      SELECT
        COALESCE((SELECT amount FROM Budget WHERE id = 1), 0) AS budgetAmount,
        COALESCE((SELECT COUNT(*) FROM Employees), 0) AS employeesCount,
        COALESCE((SELECT COUNT(*) FROM RawMaterials), 0) AS rawMaterialsCount,
        COALESCE((SELECT COUNT(*) FROM Products), 0) AS productsCount,
        COALESCE((SELECT SUM(total_sum) FROM RawMaterials), 0) AS rawMaterialsTotal,
        COALESCE((SELECT SUM(total_sum) FROM Products), 0) AS productsTotal,
        COALESCE((SELECT SUM(total_sum) FROM RawMaterialPurchases), 0) AS purchasesTotal,
        COALESCE((SELECT SUM(total_sum) FROM ProductSales), 0) AS salesTotal
    `);

    return result.recordset[0];
  },

  async getRawMaterialsStock() {
    const pool = await getPool();
    const result = await pool.request().query(`
      SELECT
        rm.id,
        rm.name,
        rm.unit_id AS unitId,
        u.name AS unitName,
        rm.quantity,
        rm.total_sum AS totalSum
      FROM RawMaterials rm
      LEFT JOIN Units u ON rm.unit_id = u.id
      ORDER BY rm.name
    `);

    return result.recordset;
  },

  async getProductsStock() {
    const pool = await getPool();
    const result = await pool.request().query(`
      SELECT
        p.id,
        p.name,
        p.unit_id AS unitId,
        u.name AS unitName,
        p.quantity,
        p.total_sum AS totalSum
      FROM Products p
      LEFT JOIN Units u ON p.unit_id = u.id
      ORDER BY p.name
    `);

    return result.recordset;
  },

  async getPurchases() {
    const pool = await getPool();
    const result = await pool.request().query(`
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

  async getSales() {
    const pool = await getPool();
    const result = await pool.request().query(`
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

  async getProduction() {
    const pool = await getPool();
    const result = await pool.request().query(`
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

  async getBudget() {
    const pool = await getPool();
    const result = await pool.request().query(`
      SELECT
        b.id,
        b.amount,
        COALESCE((SELECT SUM(total_sum) FROM RawMaterialPurchases), 0) AS totalPurchases,
        COALESCE((SELECT SUM(total_sum) FROM ProductSales), 0) AS totalSales
      FROM Budget b
      ORDER BY b.id
    `);

    return result.recordset;
  },
};
