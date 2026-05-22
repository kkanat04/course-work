import type { Product } from '../types';
import { request } from './client';

interface ApiProduct {
  id: number;
  name: string;
  unitId: number;
  unitName?: string;
  quantity: number;
  totalSum: number;
}

const fromApi = (product: ApiProduct): Product => ({
  amount: Number(product.totalSum),
  id: product.id,
  name: product.name,
  quantity: Number(product.quantity),
  unitId: product.unitId,
});

const toApi = (product: Partial<Omit<Product, 'id'>>) => ({
  name: product.name,
  quantity: product.quantity,
  totalSum: product.amount,
  unitId: product.unitId,
});

export const productsApi = {
  create: (product: Omit<Product, 'id'>) =>
    request<ApiProduct>('/products', {
      body: JSON.stringify(toApi(product)),
      method: 'POST',
    }).then(fromApi),
  delete: (id: number) =>
    request<{ message: string }>(`/products/${id}`, {
      method: 'DELETE',
    }),
  getAll: () => request<ApiProduct[]>('/products').then((products) => products.map(fromApi)),
  update: (id: number, product: Partial<Omit<Product, 'id'>>) =>
    request<ApiProduct>(`/products/${id}`, {
      body: JSON.stringify(toApi(product)),
      method: 'PUT',
    }).then(fromApi),
};
