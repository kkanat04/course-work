import { createCrudController } from '../utils/controllerFactory';
import { employeesService } from '../services/employees.service';

export const employeesController = createCrudController(employeesService);
