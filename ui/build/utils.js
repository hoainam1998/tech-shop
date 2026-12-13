const path = require('path');
const dotenv = require('dotenv');
const { merge } = require('webpack-merge');
const { z } = require('zod');

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production']),
  BASE_URL: z.url({ message: 'BASE_URL must be a valid URL' }),
  PORT: z.coerce.number().int().positive(),
  TENANT_NAME: z.enum(['admin', 'customer', 'employee']),
  REQUEST_TIMEOUT: z.number().int().positive().default(5000),
}).required();

/**
 * Joining the paths.
 * @param {string[]} paths - The paths.
 * @returns {string} path
 */
function pathJoin (...paths) {
  return path.posix.join(...paths);
};

/**
 * Get resolve path.
 * @param {string[]} filePath - file path.
 * @returns {string} path
 */
function getResolvePath(...filePaths) {
  return path.resolve(__dirname, ...filePaths);
}

/**
 * Get asset path.
 * @param {string[]} filePath - asset path.
 * @returns {string} path
 */
function getAssetPath(...paths) {
  return pathJoin(...paths);
}

/**
 * Return an environment config object with the path.
 * @param {string} path - The .env file path.
 * @returns Environment config object.
 */
function getSpecificEnv(path) {
  return dotenv.config({ path }).parsed || {};
}

/**
 * Merging default and extra into the finish webpack config.
 * @param {object} previousEnv - The previous environment.
 * @param {(env: object) => object} commonConfigCallback - The function accept env object and return the default webpack config.
 * @param {(env: object) => object} extraConfigCallback - Accept env object and return the extra webpack config.
 * @returns The complete webpack config.
 */
function mergingWebpackConfig(previousEnv, commonConfigCallback, extraConfigCallback) {
  const path = getResolvePath('..', 'apps', previousEnv.source, '.env');
  const env = { ...getSpecificEnv(path), ...previousEnv };
  const commonConfig = commonConfigCallback(env);
  const extraConfig = extraConfigCallback(env);
  return merge(commonConfig, extraConfig);
}

/**
 * Throw error message when env config is not valid.
 * @param {object} env - The env object.
 */
function validatingEnv(env) {
  const parsedEnv = envSchema.safeParse(env);
  if (!parsedEnv.success) {
    console.error('❌ Invalid environment variables:', parsedEnv.error.issues);
    process.exit(1) ;
  }
}

module.exports = {
  getResolvePath,
  getAssetPath,
  pathJoin,
  getSpecificEnv,
  mergingWebpackConfig,
  validatingEnv,
};
