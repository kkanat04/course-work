import { createCrudController } from '../utils/controllerFactory';
import { productsService } from '../services/products.service';

export const productsController = createCrudController(productsService);
