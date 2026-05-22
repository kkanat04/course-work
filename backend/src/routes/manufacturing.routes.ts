import { Router } from 'express';
import { manufacturingController } from '../controllers/manufacturing.controller';

export const manufacturingRouter = Router();

manufacturingRouter.get('/', manufacturingController.getAll);
manufacturingRouter.get('/:id', manufacturingController.getById);
manufacturingRouter.post('/', manufacturingController.create);
