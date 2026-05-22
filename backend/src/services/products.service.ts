import { createCrudService } from './crud.service';
import type { CreateProductDto, Product, UpdateProductDto } from '../types';

export const productsService = createCrudService<Product, CreateProductDto, UpdateProductDto>({
  selectAllQuery: `
    SELECT
      p.id,
      p.name,
      p.unit_id AS unitId,
      u.name AS unitName,
      p.quantity,
      p.total_sum AS totalSum
    FROM Products p
    LEFT JOIN Units u ON p.unit_id = u.id
    ORDER BY p.id
  `,
  selectByIdQuery: `
    SELECT
      p.id,
      p.name,
      p.unit_id AS unitId,
      u.name AS unitName,
      p.quantity,
      p.total_sum AS totalSum
    FROM Products p
    LEFT JOIN Units u ON p.unit_id = u.id
    WHERE p.id = @id
  `,
  tableName: 'Products',
  writableColumns: {
    name: 'name',
    quantity: 'quantity',
    totalSum: 'total_sum',
    unitId: 'unit_id',
  },
});
