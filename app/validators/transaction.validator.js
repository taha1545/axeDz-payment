const { query, param } = require('express-validator');

const userTransactionsValidator = () => [
  query('type')
    .optional()
    .isIn(['credit', 'debit'])
    .withMessage('type must be credit or debit'),

  query('status')
    .optional()
    .isIn(['pending', 'success', 'failed'])
    .withMessage('invalid status'),
];

module.exports = {
  userTransactionsValidator,
};