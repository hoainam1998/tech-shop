/* eslint-disable @typescript-eslint/no-explicit-any */
import Api from '@monorepo/axios';

/**
 * Concat root url vs sub url.
 */
export default function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
  const originMethod = descriptor.value;
  descriptor.value = function (...args: any[]) {
    const rootUrl = (this as unknown as Api).Name;
    args[0] = `${rootUrl}/${args[0]}`;
    return originMethod.apply(this, args);
  };
  return descriptor;
}
