const express = require('express');
const { paymentValidators } = require('../app/validators');
const { paymentController } = require('../controllers');
const { asyncHandler, validateRequest } = require('../app/middlewares');

const router = express.Router();

router.post(
  '/',
  ...paymentValidators.initiatePaymentValidator(),
  validateRequest,
  asyncHandler(paymentController.initiatePayment),
);

router.get(
  '/:orderId/status',
  ...paymentValidators.syncPaymentStatusValidator(),
  validateRequest,
  asyncHandler(paymentController.syncPaymentStatus),
);

router.get(
  '/user/:userId/history',
  ...paymentValidators.paymentHistoryValidator(),
  validateRequest,
  asyncHandler(paymentController.getPaymentHistory),
);

module.exports = router;
