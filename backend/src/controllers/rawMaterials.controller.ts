import { createCrudController } from '../utils/controllerFactory';
import { rawMaterialsService } from '../services/rawMaterials.service';

export const rawMaterialsController = createCrudController(rawMaterialsService);
