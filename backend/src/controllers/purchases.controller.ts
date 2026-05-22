import { purchasesService } from '../services/purchases.service';
import { createAppError } from '../utils/sqlErrorHandler';
import { handleAsync, parseRequestId } from '../utils/controllerFactory';

const ensurePurchaseBody = (body: Record<string, unknown>) => {
  const required = ['rawMaterialId', 'quantity', 'totalSum', 'purchaseDate', 'employeeId'];
  const missing = required.filter((field) => body[field] === undefined || body[field] === null || body[field] === '');

  if (missing.length > 0) {
    throw createAppError(`Missing required fields: ${missing.join(', ')}`, 400);
  }

  if (Number(body.quantity) <= 0) {
    throw createAppError('Количество закупки должно быть больше нуля', 400);
  }

  if (Number(body.totalSum) <= 0) {
    throw createAppError('Сумма закупки должна быть больше нуля', 400);
  }
};

export const purchasesController = {
  getAll: handleAsync(async (_req, res) => {
    const data = await purchasesService.getAll();
    res.json({ success: true, data });
  }),

  getById: handleAsync(async (req, res) => {
    const data = await purchasesService.getById(parseRequestId(req.params.id));

    if (!data) {
      throw createAppError('Record not found', 404);
    }

    res.json({ success: true, data });
  }),

  create: handleAsync(async (req, res) => {
    ensurePurchaseBody(req.body);
    await purchasesService.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Закупка сырья успешно добавлена',
    });
  }),
};
