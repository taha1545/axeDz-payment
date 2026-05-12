const express = require('express');
const { transactionValidators } = require('../app/validators');
const { transactionController } = require('../controllers');
const { asyncHandler, validateRequest } = require('../app/middlewares');

const router = express.Router();

router.get(
  '/user/:userId',
  ...transactionValidators.userTransactionsValidator(),
  validateRequest,
  asyncHandler(transactionController.getTransactionHistory),
);

module.exports = router;
