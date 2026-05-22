import { createCrudController } from '../utils/controllerFactory';
import { unitsService } from '../services/units.service';

export const unitsController = createCrudController(unitsService);
