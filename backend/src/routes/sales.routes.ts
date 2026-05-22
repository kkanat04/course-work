import { Router } from 'express';
import { salesController } from '../controllers/sales.controller';

export const salesRouter = Router();

salesRouter.get('/', salesController.getAll);
salesRouter.get('/:id', salesController.getById);
salesRouter.post('/', salesController.create);
