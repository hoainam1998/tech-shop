import {
  sanitizeData,
  validateApiUrl,
  generateApiUrl,
  generateRouteUrl,
  validateRouterUrl,
  clsx,
} from '@monorepo/utils';

/**
 * Check value is plain object or not.
 * @param value - A input value.
 * @returns Return true if value is plain object, otherwise false.
 */
const isPlainObject = (value: unknown): boolean => {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const proto = Object.getPrototypeOf(value);
  return proto === null || proto === Object.prototype;
};

/**
 * Check value is primitive or plain object value, otherwise false.
 * @param val - A input value.
 * @returns Return true if value is primitive or plain object value, otherwise false.
 */
const isPlain = (val: unknown): boolean => {
  return (
    typeof val === 'undefined' ||
    val === null ||
    typeof val === 'string' ||
    typeof val === 'boolean' ||
    typeof val === 'number' ||
    Array.isArray(val) ||
    isPlainObject(val)
  );
};

export {
  isPlainObject,
  isPlain,
  validateApiUrl,
  generateApiUrl,
  generateRouteUrl,
  validateRouterUrl,
  sanitizeData,
  clsx,
};
