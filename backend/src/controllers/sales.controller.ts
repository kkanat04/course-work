import { salesService } from '../services/sales.service';
import { createAppError } from '../utils/sqlErrorHandler';
import { handleAsync, parseRequestId } from '../utils/controllerFactory';

const ensureSaleBody = (body: Record<string, unknown>) => {
  const required = ['productId', 'quantity', 'totalSum', 'saleDate', 'employeeId'];
  const missing = required.filter((field) => body[field] === undefined || body[field] === null || body[field] === '');

  if (missing.length > 0) {
    throw createAppError(`Missing required fields: ${missing.join(', ')}`, 400);
  }

  if (Number(body.quantity) <= 0) {
    throw createAppError('Количество продажи должно быть больше нуля', 400);
  }

  if (Number(body.totalSum) <= 0) {
    throw createAppError('Сумма продажи должна быть больше нуля', 400);
  }
};

export const salesController = {
  getAll: handleAsync(async (_req, res) => {
    const data = await salesService.getAll();
    res.json({ success: true, data });
  }),

  getById: handleAsync(async (req, res) => {
    const data = await salesService.getById(parseRequestId(req.params.id));

    if (!data) {
      throw createAppError('Record not found', 404);
    }

    res.json({ success: true, data });
  }),

  create: handleAsync(async (req, res) => {
    ensureSaleBody(req.body);
    await salesService.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Продажа продукции успешно добавлена',
    });
  }),
};
