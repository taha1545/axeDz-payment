const express = require('express');

const walletRoutes = require('./wallet.routes');
const transactionRoutes = require('./transaction.routes');
const paymentRoutes = require('./payment.routes');

const router = express.Router();

router.use('/wallets', walletRoutes);
router.use('/transactions', transactionRoutes);
router.use('/payments', paymentRoutes);

module.exports = router;
