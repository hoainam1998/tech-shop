import constants from '@monorepo/constants';
import { apiUrlInvalid, routerUrlInvalid } from '@monorepo/errors';
import { Environments } from '@monorepo/helpers';

/**
 * Validate api url.
 * @param {string} url - The sub url.
 * @returns Return true while url is api url, otherwise is false.
 */
const validateApiUrl = (url: string): boolean => constants.API_URL_PATTERN.test(url);

/**
 * Validate route url.
 * @param {string} url - The route url.
 * @returns Return true while url is route url, otherwise is false.
 */
const validateRouterUrl = (url: string): boolean => constants.ROUTER_URL_PATTERN.test(url);

/**
 * Return the complete api url if url is valid, otherwise throw an error. Only validate on development mode.
 * @param {string} url - The api url.
 * @returns The complete api url.
 */
const generateApiUrl = (url: string): string => {
  if (Environments.IsDevelopment) {
    if (!validateApiUrl(url)) {
      throw apiUrlInvalid;
    }
  }
  return url;
};

/**
 * Return the complete route url if it is valid, otherwise throw an error. Only validate on development mode.
 * @param {string} url - The route url.
 * @returns The complete route url.
 */
const generateRouteUrl = (url: string): string => {
  if (Environments.IsDevelopment) {
    if (!validateRouterUrl(url)) {
      throw routerUrlInvalid;
    }
  }
  return url;
};

export { validateApiUrl, validateRouterUrl, generateApiUrl, generateRouteUrl };
