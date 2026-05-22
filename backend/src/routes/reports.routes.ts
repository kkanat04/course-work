import { Router } from 'express';
import { reportsController } from '../controllers/reports.controller';

export const reportsRouter = Router();

reportsRouter.get('/dashboard', reportsController.getDashboard);
reportsRouter.get('/raw-materials-stock', reportsController.getRawMaterialsStock);
reportsRouter.get('/products-stock', reportsController.getProductsStock);
reportsRouter.get('/purchases', reportsController.getPurchases);
reportsRouter.get('/sales', reportsController.getSales);
reportsRouter.get('/production', reportsController.getProduction);
reportsRouter.get('/budget', reportsController.getBudget);
