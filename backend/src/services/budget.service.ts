import { createCrudService } from './crud.service';
import type { Budget, UpdateBudgetDto } from '../types';

export const budgetService = createCrudService<Budget, Record<string, unknown>, UpdateBudgetDto>({
  tableName: 'Budget',
  writableColumns: { amount: 'amount' },
});
