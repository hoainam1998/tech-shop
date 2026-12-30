/**
 * Throw when the api url is invalid!
 */
export const apiUrlInvalid = new Error('The api url is invalid!');

/**
 * Throw when the route url is invalid!
 */
export const routerUrlInvalid = new Error('The router url is invalid!');

/**
 * Throw when the storage name is invalid.
 */
export const storageNameInvalid = new Error('The storage name is invalid!');

/**
 * Throw when expect data is not primitive.
 */
export const isNotPlainData = new Error('Expect data must be primitive value!');

/**
 * Throw when the DOM Element which required is not valid!
 */
export const elementTargetInvalid = new Error('Element target is not valid!');

/**
 * Throw when the input data not in whitelist.
 * @param input - The input data.
 * @param whiteList - The allowed value.
 * @returns The invalid value error.
 */
export const inputDataNotInWhiteList = (input: string, whiteList: string[]) =>
  new Error(`${input} not in [${whiteList.join(', ')}]!`);

/**
 * Throw when an accordion have an unknown component.
 * @param name - The component name.
 * @returns An error.
 */
export const accordionComponentInvalid = (name: string) =>
  new Error(`The ${name} component is invalid!`);
