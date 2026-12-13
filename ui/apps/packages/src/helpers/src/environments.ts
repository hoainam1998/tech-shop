import { NODE_ENV } from '@monorepo/enums';

/**
 * Environment helper class.
 * @class
 */
export default class {
  /**
   * Return api base url.
   */
  static get ApiBaseUrl() {
    return process.env.BASE_URL!;
  }

  /**
   * Return the request timeout.
   */
  static get RequestTimeout() {
    return parseInt(process.env.REQUEST_TIMEOUT!);
  }

  /**
   * Return tenant name.
   */
  static get TenantName() {
    return process.env.TENANT_NAME;
  }

  /**
   * Return NodeENV.
   */
  static get NodeENV() {
    return process.env.NODE_ENV;
  }

  /**
   * Return true if mode is 'development'
   */
  static get IsDevelopment() {
    return this.NodeENV === NODE_ENV.DEVELOPMENT;
  }
}
