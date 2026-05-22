import type { Ingredient } from '../types';
import { request } from './client';

export const ingredientsApi = {
  create: (ingredient: Omit<Ingredient, 'id'>) =>
    request<Ingredient>('/ingredients', {
      body: JSON.stringify(ingredient),
      method: 'POST',
    }),
  delete: (id: number) =>
    request<{ message: string }>(`/ingredients/${id}`, {
      method: 'DELETE',
    }),
  getAll: () => request<Ingredient[]>('/ingredients'),
  update: (id: number, ingredient: Partial<Omit<Ingredient, 'id'>>) =>
    request<Ingredient>(`/ingredients/${id}`, {
      body: JSON.stringify(ingredient),
      method: 'PUT',
    }),
};
