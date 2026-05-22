import { Router } from 'express';
import { positionsController } from '../controllers/positions.controller';

export const positionsRouter = Router();

positionsRouter.get('/', positionsController.getAll);
positionsRouter.get('/:id', positionsController.getById);
positionsRouter.post('/', positionsController.create);
positionsRouter.put('/:id', positionsController.update);
positionsRouter.delete('/:id', positionsController.delete);
