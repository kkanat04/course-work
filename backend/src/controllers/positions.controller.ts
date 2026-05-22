import { createCrudController } from '../utils/controllerFactory';
import { positionsService } from '../services/positions.service';

export const positionsController = createCrudController(positionsService);
