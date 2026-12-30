import sanitizeData from './sanitize-data';
import { generateApiUrl, validateApiUrl, validateRouterUrl, generateRouteUrl } from './url';
import { isPlain, isPlainObject } from './check-data-is-plain';

/**
 * Return class text from array.
 * @param {*[]} classes - array contain object or string to parse them to class.
 * @returns {string} - class text.
 */
const clsx = (...classes: unknown[]): string => {
  const classList: string[] = classes.map((cls) => {
    switch (typeof cls) {
      case 'object':
        return Object.keys(cls as object)
          .reduce((classTextEmpty, key) => {
            if ((cls as object)[key]) {
              classTextEmpty += `${key} `;
              return classTextEmpty;
            } else {
              return classTextEmpty;
            }
          }, '')
          .trim();
      case 'string':
        return cls.trim();
      default:
        return '';
    }
  });

  return classList
    .filter((cls) => !!cls)
    .join(' ')
    .trim();
};

/**
 * Return the FormData if form id was exist.
 * @param formId - Them form element id.
 * @returns Return the FormData.
 */
const getForm = (formId: string): FormData | undefined => {
  const formElement = document.forms.namedItem(formId);
  if (formElement) {
    return new FormData(formElement);
  }
};

export {
  sanitizeData,
  generateApiUrl,
  validateApiUrl,
  validateRouterUrl,
  generateRouteUrl,
  isPlain,
  isPlainObject,
  getForm,
  clsx,
};
