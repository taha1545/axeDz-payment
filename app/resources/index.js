
const successResponse = (res, data, message = 'Request processed successfully', statusCode = 200) =>
  //
  res.status(statusCode).json({
    success: true,
    message,
    data,
  });

module.exports = {
  successResponse,
};