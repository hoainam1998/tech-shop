const devConfig = require('./dev.env');

module.exports = { ...devConfig, NODE_ENV: 'production' };
