import type { ReactNode } from 'react';

export type PageKey =
  | 'dashboard'
  | 'rawMaterials'
  | 'products'
  | 'units'
  | 'employees'
  | 'positions'
  | 'ingredients'
  | 'budget'
  | 'purchases'
  | 'sales'
  | 'manufacturing'
  | 'reports';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastMessage {
  id: number;
  type: ToastType;
  title: string;
  description?: string;
}

export interface Unit {
  id: number;
  name: string;
}

export interface RawMaterial {
  id: number;
  name: string;
  unitId: number;
  quantity: number;
  amount: number;
}

export interface Product {
  id: number;
  name: string;
  unitId: number;
  quantity: number;
  amount: number;
}

export interface Position {
  id: number;
  title: string;
}

export interface Employee {
  id: number;
  fullName: string;
  positionId: number;
  salary: number;
  address: string;
  phone: string;
}

export interface Ingredient {
  id: number;
  productId: number;
  rawMaterialId: number;
  quantity: number;
}

export interface Budget {
  id: number;
  amount: number;
}

export interface RawMaterialPurchase {
  id: number;
  rawMaterialId: number;
  quantity: number;
  amount: number;
  date: string;
  employeeId: number;
}

export interface ProductSale {
  id: number;
  productId: number;
  quantity: number;
  amount: number;
  date: string;
  employeeId: number;
}

export interface ProductManufacturing {
  id: number;
  productId: number;
  quantity: number;
  date: string;
  employeeId: number;
}

export interface Column<T> {
  header: string;
  render: (row: T) => ReactNode;
  searchValue?: (row: T) => string;
  className?: string;
}

export interface SelectOption {
  value: string;
  label: string;
}
