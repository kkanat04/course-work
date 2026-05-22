import type { RawMaterial } from '../types';
import { request } from './client';

interface ApiRawMaterial {
  id: number;
  name: string;
  unitId: number;
  unitName?: string;
  quantity: number;
  totalSum: number;
}

const fromApi = (material: ApiRawMaterial): RawMaterial => ({
  amount: Number(material.totalSum),
  id: material.id,
  name: material.name,
  quantity: Number(material.quantity),
  unitId: material.unitId,
});

const toApi = (material: Partial<Omit<RawMaterial, 'id'>>) => ({
  name: material.name,
  quantity: material.quantity,
  totalSum: material.amount,
  unitId: material.unitId,
});

export const rawMaterialsApi = {
  create: (material: Omit<RawMaterial, 'id'>) =>
    request<ApiRawMaterial>('/raw-materials', {
      body: JSON.stringify(toApi(material)),
      method: 'POST',
    }).then(fromApi),
  delete: (id: number) =>
    request<{ message: string }>(`/raw-materials/${id}`, {
      method: 'DELETE',
    }),
  getAll: () => request<ApiRawMaterial[]>('/raw-materials').then((materials) => materials.map(fromApi)),
  update: (id: number, material: Partial<Omit<RawMaterial, 'id'>>) =>
    request<ApiRawMaterial>(`/raw-materials/${id}`, {
      body: JSON.stringify(toApi(material)),
      method: 'PUT',
    }).then(fromApi),
};
