const { validationResult } = require('express-validator');
const { ValidationError } = require('../errors');

const validateRequest = (req, _res, next) => {
  //
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(new ValidationError('Request validation failed', errors.array()));
  }
  //
  return next();
};

module.exports = validateRequest;
