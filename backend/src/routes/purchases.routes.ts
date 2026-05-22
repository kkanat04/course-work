import { Router } from 'express';
import { purchasesController } from '../controllers/purchases.controller';

export const purchasesRouter = Router();

purchasesRouter.get('/', purchasesController.getAll);
purchasesRouter.get('/:id', purchasesController.getById);
purchasesRouter.post('/', purchasesController.create);
