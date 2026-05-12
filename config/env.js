const dotenv = require('dotenv');

dotenv.config();

const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 3000),
  appName: process.env.APP_NAME || 'payment-service',
  apiPrefix: process.env.API_PREFIX || '/api',
  satim: {
    username: process.env.SATIM_USERNAME || '',
    password: process.env.SATIM_PASSWORD || '',
    terminalId: process.env.SATIM_TERMINAL || '',
    sandbox: process.env.SATIM_SANDBOX !== 'false',
    returnUrl: process.env.SATIM_RETURN_URL || 'http://localhost:3003/payment/success',
    failUrl: process.env.SATIM_FAIL_URL || 'http://localhost:3003/payment/fail',
  },
};

module.exports = env;
