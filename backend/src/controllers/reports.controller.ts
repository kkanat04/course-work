import { reportsService } from '../services/reports.service';
import { handleAsync } from '../utils/controllerFactory';

export const reportsController = {
  getDashboard: handleAsync(async (_req, res) => {
    const data = await reportsService.getDashboard();
    res.json({ success: true, data });
  }),

  getRawMaterialsStock: handleAsync(async (_req, res) => {
    const data = await reportsService.getRawMaterialsStock();
    res.json({ success: true, data });
  }),

  getProductsStock: handleAsync(async (_req, res) => {
    const data = await reportsService.getProductsStock();
    res.json({ success: true, data });
  }),

  getPurchases: handleAsync(async (_req, res) => {
    const data = await reportsService.getPurchases();
    res.json({ success: true, data });
  }),

  getSales: handleAsync(async (_req, res) => {
    const data = await reportsService.getSales();
    res.json({ success: true, data });
  }),

  getProduction: handleAsync(async (_req, res) => {
    const data = await reportsService.getProduction();
    res.json({ success: true, data });
  }),

  getBudget: handleAsync(async (_req, res) => {
    const data = await reportsService.getBudget();
    res.json({ success: true, data });
  }),
};
