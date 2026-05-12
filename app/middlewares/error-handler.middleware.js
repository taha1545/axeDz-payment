const { AppError } = require('../errors');
const logger = require('../../config/logger');

const errorHandlerMiddleware = (error, req, res, _next) => {
  //
  const normalizedError = error instanceof AppError
    ? error
    : new AppError(error.message || 'Internal server error', 500, 'INTERNAL_SERVER_ERROR');
  //
  logger.error(normalizedError.message, {
    path: req.originalUrl,
    method: req.method,
    code: normalizedError.code,
    details: normalizedError.details,
  });
  //
  return res.status(normalizedError.statusCode).json({
    success: false,
    error: {
      code: normalizedError.code,
      message: normalizedError.message,
      details: normalizedError.details,
    },
  });
};

module.exports = errorHandlerMiddleware;
