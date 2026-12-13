const { merge } = require('webpack-merge');
const common = require('./webpack.common');

module.exports = (env, args) => {
  return merge(common(env, args, false), {
    mode: 'production',
    devtool: 'source-map',
    optimization: {
      minimize: true,
      runtimeChunk: 'single',
      splitChunks: {
        chunks: 'all',
      },
    },
    performance: {
      hints: false,
      maxEntrypointSize: 512000,
      maxAssetSize: 512000,
    },
  });
};
