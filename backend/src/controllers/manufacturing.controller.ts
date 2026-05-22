import { manufacturingService } from '../services/manufacturing.service';
import { createAppError } from '../utils/sqlErrorHandler';
import { handleAsync, parseRequestId } from '../utils/controllerFactory';

const ensureManufacturingBody = (body: Record<string, unknown>) => {
  const required = ['productId', 'quantity', 'manufactureDate', 'employeeId'];
  const missing = required.filter((field) => body[field] === undefined || body[field] === null || body[field] === '');

  if (missing.length > 0) {
    throw createAppError(`Missing required fields: ${missing.join(', ')}`, 400);
  }

  if (Number(body.quantity) <= 0) {
    throw createAppError('Количество производства должно быть больше нуля', 400);
  }
};

export const manufacturingController = {
  getAll: handleAsync(async (_req, res) => {
    const data = await manufacturingService.getAll();
    res.json({ success: true, data });
  }),

  getById: handleAsync(async (req, res) => {
    const data = await manufacturingService.getById(parseRequestId(req.params.id));

    if (!data) {
      throw createAppError('Record not found', 404);
    }

    res.json({ success: true, data });
  }),

  create: handleAsync(async (req, res) => {
    ensureManufacturingBody(req.body);
    await manufacturingService.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Производство продукции успешно добавлено',
    });
  }),
};
