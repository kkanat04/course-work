import type { ProductManufacturing } from '../types';
import { request, toDateInputValue } from './client';

interface ApiManufacturing {
  id: number;
  productId: number;
  productName?: string;
  quantity: number;
  manufactureDate: string;
  employeeId: number;
  employeeName?: string;
}

const fromApi = (record: ApiManufacturing): ProductManufacturing => ({
  date: toDateInputValue(record.manufactureDate),
  employeeId: record.employeeId,
  id: record.id,
  productId: record.productId,
  quantity: Number(record.quantity),
});

const toApi = (record: Omit<ProductManufacturing, 'id'>) => ({
  employeeId: record.employeeId,
  manufactureDate: record.date,
  productId: record.productId,
  quantity: record.quantity,
});

export const manufacturingApi = {
  create: (record: Omit<ProductManufacturing, 'id'>) =>
    request<{ message: string }>('/product-manufacturing', {
      body: JSON.stringify(toApi(record)),
      method: 'POST',
    }),
  getAll: () => request<ApiManufacturing[]>('/product-manufacturing').then((records) => records.map(fromApi)),
};
