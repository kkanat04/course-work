import { request } from './client';

export interface DashboardReport {
  budgetAmount: number;
  employeesCount: number;
  productsCount: number;
  productsTotal: number;
  purchasesTotal: number;
  rawMaterialsCount: number;
  rawMaterialsTotal: number;
  salesTotal: number;
}

export const reportsApi = {
  getBudget: () => request('/reports/budget'),
  getDashboard: () => request<DashboardReport>('/reports/dashboard'),
  getProduction: () => request('/reports/production'),
  getProductsStock: () => request('/reports/products-stock'),
  getPurchases: () => request('/reports/purchases'),
  getRawMaterialsStock: () => request('/reports/raw-materials-stock'),
  getSales: () => request('/reports/sales'),
};
