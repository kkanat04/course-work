import type { Unit } from '../types';
import { request } from './client';

export const unitsApi = {
  create: (unit: Omit<Unit, 'id'>) =>
    request<Unit>('/units', {
      body: JSON.stringify(unit),
      method: 'POST',
    }),
  delete: (id: number) =>
    request<{ message: string }>(`/units/${id}`, {
      method: 'DELETE',
    }),
  getAll: () => request<Unit[]>('/units'),
  update: (id: number, unit: Partial<Omit<Unit, 'id'>>) =>
    request<Unit>(`/units/${id}`, {
      body: JSON.stringify(unit),
      method: 'PUT',
    }),
};
