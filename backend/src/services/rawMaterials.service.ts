import { createCrudService } from './crud.service';
import type { CreateRawMaterialDto, RawMaterial, UpdateRawMaterialDto } from '../types';

export const rawMaterialsService = createCrudService<RawMaterial, CreateRawMaterialDto, UpdateRawMaterialDto>({
  selectAllQuery: `
    SELECT
      rm.id,
      rm.name,
      rm.unit_id AS unitId,
      u.name AS unitName,
      rm.quantity,
      rm.total_sum AS totalSum
    FROM RawMaterials rm
    LEFT JOIN Units u ON rm.unit_id = u.id
    ORDER BY rm.id
  `,
  selectByIdQuery: `
    SELECT
      rm.id,
      rm.name,
      rm.unit_id AS unitId,
      u.name AS unitName,
      rm.quantity,
      rm.total_sum AS totalSum
    FROM RawMaterials rm
    LEFT JOIN Units u ON rm.unit_id = u.id
    WHERE rm.id = @id
  `,
  tableName: 'RawMaterials',
  writableColumns: {
    name: 'name',
    quantity: 'quantity',
    totalSum: 'total_sum',
    unitId: 'unit_id',
  },
});
