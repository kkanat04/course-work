import { getPool } from '../config/db';
import { createAppError } from '../utils/sqlErrorHandler';

export interface CrudService<TRecord = unknown, TCreate = unknown, TUpdate = unknown> {
  create(data: TCreate): Promise<TRecord>;
  delete(id: number): Promise<void>;
  getAll(): Promise<TRecord[]>;
  getById(id: number): Promise<TRecord | null>;
  update(id: number, data: TUpdate): Promise<TRecord | null>;
}

interface CrudServiceConfig {
  idColumn?: string;
  selectAllQuery?: string;
  selectByIdQuery?: string;
  tableName: string;
  writableColumns: Record<string, string>;
  orderBy?: string;
}

const normalizePayload = (payload: Record<string, unknown>, writableColumns: Record<string, string>) => {
  const entries = Object.entries(writableColumns)
    .filter(([field]) => Object.prototype.hasOwnProperty.call(payload, field))
    .map(([field, column]) => [field, column, payload[field]] as const);

  return entries;
};

export const createCrudService = <TRecord, TCreate extends object, TUpdate extends object>({
  idColumn = 'id',
  orderBy = 'id',
  selectAllQuery,
  selectByIdQuery,
  tableName,
  writableColumns,
}: CrudServiceConfig): CrudService<TRecord, TCreate, TUpdate> => ({
  async getAll() {
    const pool = await getPool();
    const query = selectAllQuery ?? `SELECT * FROM ${tableName} ORDER BY ${orderBy}`;
    const result = await pool.request().query<TRecord>(query);

    return result.recordset;
  },

  async getById(id) {
    const pool = await getPool();
    const query = selectByIdQuery ?? `SELECT * FROM ${tableName} WHERE ${idColumn} = @id`;
    const result = await pool
      .request()
      .input('id', id)
      .query<TRecord>(query);

    return result.recordset[0] ?? null;
  },

  async create(data) {
    const payload = normalizePayload(data as Record<string, unknown>, writableColumns);
    const columns = payload.map(([, column]) => column);

    if (columns.length === 0) {
      throw createAppError('No writable fields provided', 400);
    }

    const request = (await getPool()).request();
    payload.forEach(([field, , value]) => request.input(field, value));

    const result = await request.query<{ id: number }>(`
      INSERT INTO ${tableName} (${columns.join(', ')})
      OUTPUT INSERTED.${idColumn} AS id
      VALUES (${payload.map(([field]) => `@${field}`).join(', ')})
    `);

    const createdId = result.recordset[0]?.id;
    const created = createdId ? await this.getById(createdId) : null;

    if (!created) {
      throw createAppError('Record was created but could not be read back', 500);
    }

    return created;
  },

  async update(id, data) {
    const payload = normalizePayload(data as Record<string, unknown>, writableColumns);
    const columns = payload.map(([, column]) => column);

    if (columns.length === 0) {
      throw createAppError('No writable fields provided', 400);
    }

    const request = (await getPool()).request().input('id', id);
    payload.forEach(([field, , value]) => request.input(field, value));

    const result = await request.query<{ id: number }>(`
      UPDATE ${tableName}
      SET ${payload.map(([field, column]) => `${column} = @${field}`).join(', ')}
      OUTPUT INSERTED.${idColumn} AS id
      WHERE ${idColumn} = @id
    `);

    const updatedId = result.recordset[0]?.id;
    return updatedId ? this.getById(updatedId) : null;
  },

  async delete(id) {
    const pool = await getPool();
    const result = await pool
      .request()
      .input('id', id)
      .query(`DELETE FROM ${tableName} WHERE ${idColumn} = @id`);

    if (result.rowsAffected[0] === 0) {
      throw createAppError('Record not found', 404);
    }
  },
});
