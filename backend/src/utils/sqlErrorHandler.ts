import type { AppError } from '../types';

export const createAppError = (message: string, statusCode = 500, details?: unknown): AppError => {
  const error = new Error(message) as AppError;
  error.statusCode = statusCode;
  error.details = details;
  return error;
};

export const getErrorMessage = (error: unknown) => (error instanceof Error ? error.message : String(error));

export const isBudgetError = (error: unknown) => {
  const message = getErrorMessage(error).toLowerCase();

  return message.includes('недостаточно средств') || message.includes('budget') || message.includes('insufficient');
};

export const isRawMaterialStockError = (error: unknown) => {
  const message = getErrorMessage(error).toLowerCase();

  return message.includes('недостаточно сырья') || message.includes('raw material') || message.includes('materials');
};

export const isProductStockError = (error: unknown) => {
  const message = getErrorMessage(error).toLowerCase();

  return (
    message.includes('недостаточно готовой продукции') ||
    message.includes('product stock') ||
    message.includes('product quantity')
  );
};

export const normalizeSqlError = (error: unknown): AppError => {
  if (isBudgetError(error)) {
    return createAppError('Недостаточно средств в бюджете для закупки сырья', 400, error);
  }

  if (isRawMaterialStockError(error)) {
    return createAppError('Недостаточно сырья для производства продукции', 400, error);
  }

  if (isProductStockError(error)) {
    return createAppError('Недостаточно готовой продукции для продажи', 400, error);
  }

  if (error instanceof Error) {
    return createAppError(error.message, 500, error);
  }

  return createAppError('Database error', 500, error);
};
