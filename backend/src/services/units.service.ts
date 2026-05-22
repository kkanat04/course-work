import { createCrudService } from './crud.service';
import type { CreateUnitDto, Unit, UpdateUnitDto } from '../types';

export const unitsService = createCrudService<Unit, CreateUnitDto, UpdateUnitDto>({
  tableName: 'Units',
  writableColumns: { name: 'name' },
});
