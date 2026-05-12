const { Satim } = require('satim-node-sdk');
const env = require('./env');

const satim = new Satim({
  username: env.satim.username,
  password: env.satim.password,
  terminalId: env.satim.terminalId,
  sandbox: env.satim.sandbox,
});

module.exports = satim;
