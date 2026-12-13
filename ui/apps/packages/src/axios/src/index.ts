import constants from '@monorepo/constants';
import { apiUrlInvalid } from '@monorepo/errors';
import { requestHandle } from '@monorepo/decorators';
import { Environments } from '@monorepo/helpers';
import api, { type AxiosRequestConfig } from './axios';

/**
 * Api helper class by provide a name to identify what service.
 * @class
 */
class Api {
  private _name: string;

  constructor(name: string) {
    if (Environments.IsDevelopment) {
      if (!constants.API_URL_PATTERN.test(name)) {
        throw apiUrlInvalid;
      }
    }
    this._name = name;
  }

  get Name() {
    return this._name;
  }

  /**
   * Axios get request.
   * @param subUrl - The sub url.
   * @param config - An axios config.
   * @returns - A promise.
   */
  @requestHandle
  get<T>(subUrl: string, config?: AxiosRequestConfig): Promise<T> {
    return api.get(subUrl, config);
  }
}

export default Api;
