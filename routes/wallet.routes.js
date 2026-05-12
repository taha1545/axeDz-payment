const express = require('express');
const { walletValidators } = require('../app/validators');
const { walletController } = require('../controllers');
const { asyncHandler, validateRequest } = require('../app/middlewares');

const router = express.Router();


router.get(
  '/:userId',
  ...walletValidators.walletBalanceValidator(),
  validateRequest,
  asyncHandler(walletController.getWalletBalance),
);

module.exports = router;
