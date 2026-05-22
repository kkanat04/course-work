import { createCrudService } from './crud.service';
import type { CreateIngredientDto, Ingredient, UpdateIngredientDto } from '../types';

export const ingredientsService = createCrudService<Ingredient, CreateIngredientDto, UpdateIngredientDto>({
  selectAllQuery: `
    SELECT
      i.id,
      i.product_id AS productId,
      p.name AS productName,
      i.raw_material_id AS rawMaterialId,
      rm.name AS rawMaterialName,
      i.quantity
    FROM Ingredients i
    LEFT JOIN Products p ON i.product_id = p.id
    LEFT JOIN RawMaterials rm ON i.raw_material_id = rm.id
    ORDER BY i.id
  `,
  selectByIdQuery: `
    SELECT
      i.id,
      i.product_id AS productId,
      p.name AS productName,
      i.raw_material_id AS rawMaterialId,
      rm.name AS rawMaterialName,
      i.quantity
    FROM Ingredients i
    LEFT JOIN Products p ON i.product_id = p.id
    LEFT JOIN RawMaterials rm ON i.raw_material_id = rm.id
    WHERE i.id = @id
  `,
  tableName: 'Ingredients',
  writableColumns: {
    productId: 'product_id',
    quantity: 'quantity',
    rawMaterialId: 'raw_material_id',
  },
});
