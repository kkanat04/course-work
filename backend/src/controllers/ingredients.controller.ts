import { createCrudController } from '../utils/controllerFactory';
import { ingredientsService } from '../services/ingredients.service';

export const ingredientsController = createCrudController(ingredientsService);
