import type { ErrorRequestHandler } from 'express';
import type { ApiResponse, AppError } from '../types';

export const errorHandler: ErrorRequestHandler = (error: AppError, _req, res, _next) => {
  const originalMessage = error.message || 'Internal server error';
  const isConnectionError =
    originalMessage.includes('Failed to connect') ||
    originalMessage.includes('ETIMEOUT') ||
    originalMessage.includes('ESOCKET') ||
    originalMessage.includes('ECONNREFUSED');
  const statusCode = isConnectionError ? 500 : error.statusCode || 500;
  const response: ApiResponse = {
    success: false,
    message: isConnectionError ? 'Не удалось подключиться к SQL Server' : originalMessage,
    ...(isConnectionError ? { details: originalMessage } : {}),
  };

  res.status(statusCode).json(response);
};
