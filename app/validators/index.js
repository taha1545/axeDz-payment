const paymentValidators = require('./payment.validator');
const walletValidators = require('./wallet.validator');
const transactionValidators = require('./transaction.validator');

module.exports = {
  paymentValidators,
  walletValidators,
  transactionValidators,
};
