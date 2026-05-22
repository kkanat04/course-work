import { Router } from 'express';
import { employeesController } from '../controllers/employees.controller';

export const employeesRouter = Router();

employeesRouter.get('/', employeesController.getAll);
employeesRouter.get('/:id', employeesController.getById);
employeesRouter.post('/', employeesController.create);
employeesRouter.put('/:id', employeesController.update);
employeesRouter.delete('/:id', employeesController.delete);
