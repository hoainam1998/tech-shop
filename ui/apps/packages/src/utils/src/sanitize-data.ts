import sanitize from 'sanitize-html';
import type { RequestPayloadType } from '@monorepo/types';

const allowedKeys = ['oldPassword', 'password'];

const options: sanitize.IOptions = {
  allowedTags: [],
  allowedAttributes: {},
};

/**
 * Sanitize input data.
 *
 * @param {string} data - The input data.
 * @returns {string} - The sanitized data.
 */
const sanitizeData = (data: string): string => sanitize(data, options);

/**
 * Sanitizing value but exclude the keys.
 *
 * @param {string} key - The key name.
 * @param {string} value - The key value.
 * @returns {string} - Sanitized value.
 */
const sanitizing = (key: string, value: string): string => {
  if (typeof value === 'string') {
    if (allowedKeys.includes(key)) {
      return value;
    }
    return sanitizeData(value);
  }
  return value;
};

/**
 * Sanitize data object.
 *
 * @param {Record<string, unknown>} obj - The input object.
 * @returns {Record<string, string>} - The sanitized object.
 */
const sanitizeDataObject = (obj: object): Record<string, string> => {
  return Object.entries(obj).reduce((data, [key, value]) => {
    Object.assign(data, { [key]: sanitizing(key, value) });
    return data;
  }, {});
};

/**
 * Sanitizing request data.
 * @param {RequestPayloadType} payload - The input request data.
 */
export default (payload: RequestPayloadType): void => {
  if (payload.body) {
    if (payload.body instanceof FormData) {
      const formData = new FormData();
      for (const [key, value] of payload.body.entries()) {
        if (formData.has(key)) {
          formData.append(key, typeof value === 'string' ? sanitizeData(value) : value);
        } else {
          formData.set(key, typeof value === 'string' ? sanitizeData(value) : value);
        }
      }

      payload.body = formData;
    } else {
      const body = JSON.parse(JSON.stringify(payload.body));
      payload.body = sanitizeDataObject(body);
    }
  }

  if (payload.params) {
    const params = JSON.parse(JSON.stringify(payload.params));
    payload.params = sanitizeDataObject(params);
  }
};
