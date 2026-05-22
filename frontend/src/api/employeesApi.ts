import type { Employee } from '../types';
import { request } from './client';

export const employeesApi = {
  create: (employee: Omit<Employee, 'id'>) =>
    request<Employee>('/employees', {
      body: JSON.stringify(employee),
      method: 'POST',
    }),
  delete: (id: number) =>
    request<{ message: string }>(`/employees/${id}`, {
      method: 'DELETE',
    }),
  getAll: () => request<Employee[]>('/employees'),
  update: (id: number, employee: Partial<Omit<Employee, 'id'>>) =>
    request<Employee>(`/employees/${id}`, {
      body: JSON.stringify(employee),
      method: 'PUT',
    }),
};
