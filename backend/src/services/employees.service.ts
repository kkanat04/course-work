import { createCrudService } from './crud.service';
import type { CreateEmployeeDto, Employee, UpdateEmployeeDto } from '../types';

export const employeesService = createCrudService<Employee, CreateEmployeeDto, UpdateEmployeeDto>({
  selectAllQuery: `
    SELECT
      e.id,
      e.full_name AS fullName,
      e.position_id AS positionId,
      p.name AS positionName,
      e.salary,
      e.address,
      e.phone
    FROM Employees e
    LEFT JOIN Positions p ON e.position_id = p.id
    ORDER BY e.id
  `,
  selectByIdQuery: `
    SELECT
      e.id,
      e.full_name AS fullName,
      e.position_id AS positionId,
      p.name AS positionName,
      e.salary,
      e.address,
      e.phone
    FROM Employees e
    LEFT JOIN Positions p ON e.position_id = p.id
    WHERE e.id = @id
  `,
  tableName: 'Employees',
  writableColumns: {
    address: 'address',
    fullName: 'full_name',
    phone: 'phone',
    positionId: 'position_id',
    salary: 'salary',
  },
});
