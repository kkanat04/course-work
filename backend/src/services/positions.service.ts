import { createCrudService } from './crud.service';
import type { CreatePositionDto, Position, UpdatePositionDto } from '../types';

export const positionsService = createCrudService<Position, CreatePositionDto, UpdatePositionDto>({
  tableName: 'Positions',
  writableColumns: { name: 'name' },
});
