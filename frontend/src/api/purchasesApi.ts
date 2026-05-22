import type { RawMaterialPurchase } from '../types';
import { request, toDateInputValue } from './client';

interface ApiPurchase {
  id: number;
  rawMaterialId: number;
  rawMaterialName?: string;
  quantity: number;
  totalSum: number;
  purchaseDate: string;
  employeeId: number;
  employeeName?: string;
}

const fromApi = (purchase: ApiPurchase): RawMaterialPurchase => ({
  amount: Number(purchase.totalSum),
  date: toDateInputValue(purchase.purchaseDate),
  employeeId: purchase.employeeId,
  id: purchase.id,
  quantity: Number(purchase.quantity),
  rawMaterialId: purchase.rawMaterialId,
});

const toApi = (purchase: Omit<RawMaterialPurchase, 'id'>) => ({
  employeeId: purchase.employeeId,
  purchaseDate: purchase.date,
  quantity: purchase.quantity,
  rawMaterialId: purchase.rawMaterialId,
  totalSum: purchase.amount,
});

export const purchasesApi = {
  create: (purchase: Omit<RawMaterialPurchase, 'id'>) =>
    request<{ message: string }>('/raw-material-purchases', {
      body: JSON.stringify(toApi(purchase)),
      method: 'POST',
    }),
  getAll: () => request<ApiPurchase[]>('/raw-material-purchases').then((purchases) => purchases.map(fromApi)),
};
