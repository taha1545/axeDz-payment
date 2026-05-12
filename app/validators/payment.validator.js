const { body, param, query } = require('express-validator');

const initiatePaymentValidator = () => [
  body('user_id')
    .isInt({ min: 1 })
    .withMessage('user_id is required'),

  body('amount')
    .isFloat({ min: 0.01 })
    .withMessage('amount must be greater than 0'),
];

const syncPaymentStatusValidator = () => [
  body('status')
    .isIn(['success', 'failed'])
    .withMessage('invalid status'),
];


const paymentHistoryValidator = () => [

  query('status')
    .optional()
    .isIn(['pending', 'success', 'failed']),

  query('page')
    .optional()
    .isInt({ min: 1 }),

  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 }),
];

module.exports = {
  initiatePaymentValidator,
  syncPaymentStatusValidator,
  paymentHistoryValidator,
};

