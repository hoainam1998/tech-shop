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
 * Throw when an accordion have an unknown component.
 * @param name - The component name.
 * @returns - An error.
 */
export const accordionComponentInvalid = (name: string) =>
  new Error(`The ${name} component is invalid!`);
