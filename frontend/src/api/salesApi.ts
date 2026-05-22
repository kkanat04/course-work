import type { ProductSale } from '../types';
import { request, toDateInputValue } from './client';

interface ApiSale {
  id: number;
  productId: number;
  productName?: string;
  quantity: number;
  totalSum: number;
  saleDate: string;
  employeeId: number;
  employeeName?: string;
}

const fromApi = (sale: ApiSale): ProductSale => ({
  amount: Number(sale.totalSum),
  date: toDateInputValue(sale.saleDate),
  employeeId: sale.employeeId,
  id: sale.id,
  productId: sale.productId,
  quantity: Number(sale.quantity),
});

const toApi = (sale: Omit<ProductSale, 'id'>) => ({
  employeeId: sale.employeeId,
  productId: sale.productId,
  quantity: sale.quantity,
  saleDate: sale.date,
  totalSum: sale.amount,
});

export const salesApi = {
  create: (sale: Omit<ProductSale, 'id'>) =>
    request<{ message: string }>('/product-sales', {
      body: JSON.stringify(toApi(sale)),
      method: 'POST',
    }),
  getAll: () => request<ApiSale[]>('/product-sales').then((sales) => sales.map(fromApi)),
};
