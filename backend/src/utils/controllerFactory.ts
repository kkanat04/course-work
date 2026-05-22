import type { NextFunction, Request, RequestHandler, Response } from 'express';
import type { CrudService } from '../services/crud.service';
import { createAppError } from './sqlErrorHandler';

const parseId = (value: unknown) => {
  if (Array.isArray(value)) {
    throw createAppError('Invalid id parameter', 400);
  }

  const id = Number(value);

  if (!Number.isInteger(id) || id <= 0) {
    throw createAppError('Invalid id parameter', 400);
  }

  return id;
};

const asyncHandler =
  (handler: (req: Request, res: Response, next: NextFunction) => Promise<void>): RequestHandler =>
  (req, res, next) => {
    handler(req, res, next).catch(next);
  };

export const createCrudController = <TRecord, TCreate extends object, TUpdate extends object>(
  service: CrudService<TRecord, TCreate, TUpdate>,
) => ({
  getAll: asyncHandler(async (_req, res) => {
    const data = await service.getAll();
    res.json({ success: true, data });
  }),

  getById: asyncHandler(async (req, res) => {
    const data = await service.getById(parseId(req.params.id));

    if (!data) {
      throw createAppError('Record not found', 404);
    }

    res.json({ success: true, data });
  }),

  create: asyncHandler(async (req, res) => {
    const data = await service.create(req.body);
    res.status(201).json({ success: true, data });
  }),

  update: asyncHandler(async (req, res) => {
    const data = await service.update(parseId(req.params.id), req.body);

    if (!data) {
      throw createAppError('Record not found', 404);
    }

    res.json({ success: true, data });
  }),

  delete: asyncHandler(async (req, res) => {
    await service.delete(parseId(req.params.id));
    res.json({ success: true, message: 'Record deleted successfully' });
  }),
});

export const parseRequestId = parseId;
export const handleAsync = asyncHandler;
