import { Router } from 'express';
import { unitsController } from '../controllers/units.controller';

export const unitsRouter = Router();

unitsRouter.get('/', unitsController.getAll);
unitsRouter.get('/:id', unitsController.getById);
unitsRouter.post('/', unitsController.create);
unitsRouter.put('/:id', unitsController.update);
unitsRouter.delete('/:id', unitsController.delete);
