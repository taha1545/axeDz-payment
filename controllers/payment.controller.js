const { successResponse } = require('../app/resources');

const {
  initiatePaymentFlow,
  syncPaymentStatusFlow,
  getPaymentHistoryFlow,
} = require('./payment/main');

const { helpers } = require('../services/helpers.service');

//
const initiatePayment = async (req, res) => {
  const {
    user_id: userId,
    wallet_id: walletId,
    amount,
    currency,
    description,
  } = req.body;

  const data = await initiatePaymentFlow({
    userId,
    walletId,
    amount,
    currency,
    description,
  });

  return successResponse(
    res,
    data,
    'Payment initiated successfully',
    201
  );
};

//
const syncPaymentStatus = async (req, res) => {
  const { orderId } = req.params;

  const userId = req.query.user_id
    ? helpers.toUserId(req.query.user_id)
    : null;

  const data = await syncPaymentStatusFlow({
    orderId,
    userId,
  });

  return successResponse(
    res,
    data,
    'Payment status synchronized successfully'
  );
};

//
const getPaymentHistory = async (req, res) => {
  const data = await getPaymentHistoryFlow(req.params.userId);

  return successResponse(
    res,
    data,
    'Payment history fetched successfully'
  );
};

module.exports = {
  initiatePayment,
  syncPaymentStatus,
  getPaymentHistory,
};