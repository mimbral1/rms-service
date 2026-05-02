import { logger } from '../utils/logger.js';

export function errorMiddleware(error, req, res, next) {
  const statusCode = error.statusCode || 500;

  logger.error({
    requestId: req.requestId,
    error: {
      name: error.name,
      message: error.message,
      stack: error.stack,
      details: error.details
    }
  }, 'Request failed');

  res.status(statusCode).json({
    message: error.message || 'Internal server error',
    requestId: req.requestId,
    details: error.details || undefined
  });
}