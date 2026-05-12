const { NotFoundError } = require('../errors');

const notFoundMiddleware = (req, _res, next) =>
    next(new NotFoundError(`Route not found: ${req.originalUrl}`));

module.exports = notFoundMiddleware;
