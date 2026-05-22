import type { Budget } from '../types';
import { request } from './client';

export const budgetApi = {
  getAll: () => request<Budget[]>('/budget'),
  update: (id: number, budget: Partial<Omit<Budget, 'id'>>) =>
    request<Budget>(`/budget/${id}`, {
      body: JSON.stringify(budget),
      method: 'PUT',
    }),
};
