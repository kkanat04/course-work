import type { Position } from '../types';
import { request } from './client';

interface ApiPosition {
  id: number;
  name: string;
}

const fromApi = (position: ApiPosition): Position => ({
  id: position.id,
  title: position.name,
});

const toApi = (position: Partial<Omit<Position, 'id'>>) => ({
  name: position.title,
});

export const positionsApi = {
  create: (position: Omit<Position, 'id'>) =>
    request<ApiPosition>('/positions', {
      body: JSON.stringify(toApi(position)),
      method: 'POST',
    }).then(fromApi),
  delete: (id: number) =>
    request<{ message: string }>(`/positions/${id}`, {
      method: 'DELETE',
    }),
  getAll: () => request<ApiPosition[]>('/positions').then((positions) => positions.map(fromApi)),
  update: (id: number, position: Partial<Omit<Position, 'id'>>) =>
    request<ApiPosition>(`/positions/${id}`, {
      body: JSON.stringify(toApi(position)),
      method: 'PUT',
    }).then(fromApi),
};
