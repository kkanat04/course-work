export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  details?: unknown;
  message?: string;
}

export interface Unit {
  id: number;
  name: string;
}

export interface Position {
  id: number;
  name: string;
}

export interface Employee {
  id: number;
  fullName: string;
  positionId: number;
  positionName?: string;
  salary: number;
  address: string;
  phone: string;
}

export interface RawMaterial {
  id: number;
  name: string;
  unitId: number;
  unitName?: string;
  quantity: number;
  totalSum: number;
}

export interface Product {
  id: number;
  name: string;
  unitId: number;
  unitName?: string;
  quantity: number;
  totalSum: number;
}

export interface Ingredient {
  id: number;
  productId: number;
  productName?: string;
  rawMaterialId: number;
  rawMaterialName?: string;
  quantity: number;
}

export interface Budget {
  id: number;
  amount: number;
}

export interface RawMaterialPurchase {
  id: number;
  rawMaterialId: number;
  rawMaterialName?: string;
  quantity: number;
  totalSum: number;
  purchaseDate: string;
  employeeId: number;
  employeeName?: string;
}

export interface ProductSale {
  id: number;
  productId: number;
  productName?: string;
  quantity: number;
  totalSum: number;
  saleDate: string;
  employeeId: number;
  employeeName?: string;
}

export interface ProductManufacturing {
  id: number;
  productId: number;
  productName?: string;
  quantity: number;
  manufactureDate: string;
  employeeId: number;
  employeeName?: string;
}

export type CreateUnitDto = Omit<Unit, 'id'>;
export type UpdateUnitDto = Partial<CreateUnitDto>;

export type CreatePositionDto = Omit<Position, 'id'>;
export type UpdatePositionDto = Partial<CreatePositionDto>;

export type CreateEmployeeDto = Omit<Employee, 'id'>;
export type UpdateEmployeeDto = Partial<CreateEmployeeDto>;

export type CreateRawMaterialDto = Omit<RawMaterial, 'id'>;
export type UpdateRawMaterialDto = Partial<CreateRawMaterialDto>;

export type CreateProductDto = Omit<Product, 'id'>;
export type UpdateProductDto = Partial<CreateProductDto>;

export type CreateIngredientDto = Omit<Ingredient, 'id'>;
export type UpdateIngredientDto = Partial<CreateIngredientDto>;

export type UpdateBudgetDto = Partial<Omit<Budget, 'id'>>;

export interface CreateRawMaterialPurchaseDto {
  rawMaterialId: number;
  quantity: number;
  totalSum: number;
  purchaseDate: string;
  employeeId: number;
}

export interface CreateProductSaleDto {
  productId: number;
  quantity: number;
  totalSum: number;
  saleDate: string;
  employeeId: number;
}

export interface CreateProductManufacturingDto {
  productId: number;
  quantity: number;
  manufactureDate: string;
  employeeId: number;
}

export interface AppError extends Error {
  statusCode?: number;
  details?: unknown;
}
