import { generateApiUrl } from '@monorepo/utils';

/**
 * Api url generator.
 * @class
 */
class ApiUrl {
  private _baseUrl: string;

  constructor(baseUrl: string) {
    this._baseUrl = baseUrl;
  }

  /**
   * Validating and generating complete api url.
   * @protected
   * @param url - The sub url.
   * @returns The complete api url.
   */
  protected generateUrl(url: string): string {
    return generateApiUrl(`${this._baseUrl}/${url}`);
  }
}

export default ApiUrl;
