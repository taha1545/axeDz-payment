const { Wallet } = require('../db/models');
const { successResponse } = require('../app/resources');
const { NotFoundError, ValidationError } = require('../app/errors');
const helpers = require('../services/helpers.service');

const getWalletBalance = async (req, res) => {
  //
  const userId = helpers.toUserId(req.params.userId);
  if (!userId) {
    throw new ValidationError('Invalid userId', { userId: req.params.userId });
  }
  //
  const wallet = await Wallet.findOne({ where: { user_id: userId } });
  if (!wallet) {
    throw new NotFoundError('Wallet not found', { userId });
  }
  //
  const data = {
    id: wallet.id,
    user_id: wallet.user_id,
    balance: helpers.toMoneyNumber(wallet.balance),
    currency: wallet.currency,
    is_free: wallet.is_free,
    free_expires_at: wallet.free_expires_at,
  };
  //
  return successResponse(res, data, 'Wallet balance fetched successfully');
};

module.exports = {
  getWalletBalance,
};
