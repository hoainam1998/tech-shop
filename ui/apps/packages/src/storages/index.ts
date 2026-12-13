import constants from '@monorepo/constants';
import { storageNameInvalid } from '@monorepo/errors';
import { Environments } from '@monorepo/helpers';

/**
 * Storage engine class.
 * @class
 */
class Storage<T> {
  private _name: string;

  constructor(name: string) {
    console.log(constants.STORAGE_NAME_PATTERN.test(name), name);
    if (Environments.IsDevelopment) {
      if (!constants.STORAGE_NAME_PATTERN.test(name)) {
        throw storageNameInvalid;
      }
    }
    this._name = name;
  }

  /**
   * Return data stored in local storage.
   * @returns The local storage data.
   */
  getItem(): T | undefined {
    const item = localStorage.getItem(this._name);
    if (item) {
      return JSON.parse(item);
    }
  }

  /**
   * Storing data in local storage.
   * @param item - The input data.
   */
  setItem(item: T): void {
    localStorage.setItem(this._name, JSON.stringify(item));
  }

  /**
   * Removing the local storage item.
   */
  removeItem(): void {
    localStorage.removeItem(this._name);
  }

  /**
   * Clear all the local storage items.
   * @static
   */
  static clear(): void {
    localStorage.clear();
  }
}

export const UserStorage = new Storage<unknown>('user');
export const AuthStorage = new Storage('auth');

export default Storage;
