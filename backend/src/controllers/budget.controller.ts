import { createCrudController } from '../utils/controllerFactory';
import { budgetService } from '../services/budget.service';

export const budgetController = createCrudController(budgetService);
