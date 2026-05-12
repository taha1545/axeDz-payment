const { param, query } = require('express-validator');

const walletBalanceValidator = () => [
  param('user_id')
    .optional()
    .isInt({ min: 1 })
    .withMessage('user_id must be a valid integer')
];

module.exports = {
  walletBalanceValidator,
};