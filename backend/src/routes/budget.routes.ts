import { Router } from 'express';
import { budgetController } from '../controllers/budget.controller';

export const budgetRouter = Router();

budgetRouter.get('/', budgetController.getAll);
budgetRouter.get('/:id', budgetController.getById);
budgetRouter.put('/:id', budgetController.update);
