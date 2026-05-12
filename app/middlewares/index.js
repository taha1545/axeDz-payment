const asyncHandler = require('./async-handler.middleware');
const validateRequest = require('./validate-request.middleware');
const notFoundMiddleware = require('./not-found.middleware');
const errorHandlerMiddleware = require('./error-handler.middleware');

module.exports = {
  asyncHandler,
  validateRequest,
  notFoundMiddleware,
  errorHandlerMiddleware,
};
