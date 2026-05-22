import { Router } from 'express';
import { ingredientsController } from '../controllers/ingredients.controller';

export const ingredientsRouter = Router();

ingredientsRouter.get('/', ingredientsController.getAll);
ingredientsRouter.get('/:id', ingredientsController.getById);
ingredientsRouter.post('/', ingredientsController.create);
ingredientsRouter.put('/:id', ingredientsController.update);
ingredientsRouter.delete('/:id', ingredientsController.delete);
