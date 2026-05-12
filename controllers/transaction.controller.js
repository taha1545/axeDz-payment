const { Transaction } = require('../db/models');
const { successResponse } = require('../app/resources');
const { ValidationError } = require('../app/errors');
const helpers = require('../services/helpers.service');

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 20;


const getTransactionHistory = async (req, res) => {
  //
  const userId = helpers.toUserId(req.params.userId);
  //
  const page = req.query.page || DEFAULT_PAGE;
  const limit = req.query.limit || DEFAULT_LIMIT;
  const offset = (page - 1) * limit;
  //
  const { rows, count: totalItems } = await Transaction.findAndCountAll({
    where: { user_id: userId },
    order: [['created_at', 'DESC']],
    limit,
    offset,
  });
  //
  const transactions = rows;
  const totalPages = Math.ceil(totalItems / limit) || 1;
  //
  return successResponse(
    res,
    {
      transactions,
      pagination: {
        page,
        limit,
        total_items: totalItems,
        total_pages: totalPages,
        has_next_page: page < totalPages,
        has_previous_page: page > 1,
      },
    },
    'Transaction history fetched successfully'
  );
};

module.exports = {
  getTransactionHistory,
};
