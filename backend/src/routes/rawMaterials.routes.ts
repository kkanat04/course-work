import { Router } from 'express';
import { rawMaterialsController } from '../controllers/rawMaterials.controller';

export const rawMaterialsRouter = Router();

rawMaterialsRouter.get('/', rawMaterialsController.getAll);
rawMaterialsRouter.get('/:id', rawMaterialsController.getById);
rawMaterialsRouter.post('/', rawMaterialsController.create);
rawMaterialsRouter.put('/:id', rawMaterialsController.update);
rawMaterialsRouter.delete('/:id', rawMaterialsController.delete);
