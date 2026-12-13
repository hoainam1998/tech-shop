const HtmlWebpackPlugin = require('html-webpack-plugin');
const svgToMiniDataURI = require('mini-svg-data-uri');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const ESLintPlugin = require('eslint-webpack-plugin');
const ReactRefreshWebpackPlugin = require('@pmmmwh/react-refresh-webpack-plugin');
const { DefinePlugin } = require('webpack');
const { getResolvePath, getAssetPath, validatingEnv } = require('./utils');
const { OUTPUT_DIR, PUBLIC, PUBLIC_PATH } = require('./config');
const { dev, prod } = require('../config');
const alias = require('./alias');

// process.env.BASE_URL at here was config by docker,
// if it exist, then app is running by docker.
const getEnv = (env, isDevelopment) => {
  delete env.source;
  const envConfigMerged = { ...(isDevelopment ? dev : prod), ...env };
  validatingEnv(envConfigMerged);
  return {
    'process.env': JSON.stringify({ ...(isDevelopment ? dev : prod), ...env }),
    ...(process.env.BASE_URL
      ? {
          'process.env.BASE_URL': JSON.stringify(process.env.BASE_URL),
        }
      : {}),
  };
};

module.exports = (env, args, isDevelopment) => {
  const source = env.source;
  return {
    entry: getResolvePath('..', args.entry[0]),
    output: {
      filename: isDevelopment ? 'js/[name].bundle.js' : 'js/[name].[contenthash].bundle.js',
      path: getResolvePath(`${OUTPUT_DIR}/${env.source}`),
      publicPath: PUBLIC_PATH,
      clean: true,
    },
    plugins: [
      new HtmlWebpackPlugin({
        title: 'Tech Shop',
        favicon: getAssetPath('apps', source, PUBLIC, 'favicon.svg'),
        template: getAssetPath('apps', source, PUBLIC, 'index.html'),
      }),
      new DefinePlugin(getEnv(env, isDevelopment)),
      isDevelopment && new ReactRefreshWebpackPlugin({ exclude: /node_modules/ }),
      !isDevelopment &&
        new MiniCssExtractPlugin({
          filename: 'css/[name].[contenthash].css',
        }),
      new ESLintPlugin({
        extensions: ['js', 'jsx', 'ts', 'tsx'],
        configType: 'flat',
      }),
    ].filter(Boolean),
    resolve: {
      extensions: ['.ts', '.tsx', '.js', '.jsx', '.json'],
      alias: alias(source),
    },
    module: {
      rules: [
        {
          test: /\.(tsx|ts|js)$/,
          exclude: /node_modules/,
          use: [
            {
              loader: 'babel-loader',
              options: {
                presets: ['@babel/preset-env', '@babel/preset-react', '@babel/preset-typescript'],
                plugins: [
                  isDevelopment && require.resolve('react-refresh/babel'),
                  !isDevelopment
                    ? ['babel-plugin-jsx-remove-data-test-id', { attributes: ['data-testid'] }]
                    : null,
                ].filter(Boolean),
              },
            },
            {
              loader: 'ts-loader',
              options: {
                transpileOnly: true,
              },
            },
          ],
        },
        {
          test: /\.(c|sa|sc)ss$/,
          use: [
            isDevelopment ? 'style-loader' : MiniCssExtractPlugin.loader,
            {
              loader: 'css-loader',
              options: {
                sourceMap: true,
              },
            },
            {
              loader: 'sass-loader',
              options: {
                sourceMap: true,
                sassOptions: {
                  silenceDeprecations: [
                    'import',
                    'global-builtin',
                    'color-functions',
                    'if-function',
                  ],
                  quietDeps: true,
                },
              },
            },
          ],
        },
        {
          test: /\.(png|jpg|jpeg)$/i,
          type: 'asset/resource',
          generator: {
            filename: 'image/[hash][ext][query]',
          },
        },
        {
          test: /\.svg/,
          type: 'asset/inline',
          generator: {
            dataUrl: (content) => svgToMiniDataURI(content.toString()),
          },
        },
        {
          test: /\.(woff|woff2|eot|ttf|otf)$/i,
          type: 'asset/resource',
          generator: {
            filename: 'fonts/[name][ext]',
          },
        },
      ],
    },
  };
};
