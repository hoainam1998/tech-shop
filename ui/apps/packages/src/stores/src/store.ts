import { produce } from 'immer';
import { isPlain } from '@monorepo/utils';
import { isNotPlainData } from '@monorepo/errors';

type ListenerType = () => void;

/**
 * Pattern store class that support useSyncExternalStore.
 * @class
 */
class Store<T> {
  private _currentStore: T;
  private _listeners: ListenerType[] = [];

  constructor(store: T) {
    this._currentStore = store;
  }

  get CurrentStore() {
    return this._currentStore;
  }

  set CurrentStore(data: T) {
    if (isPlain(data)) {
      this._currentStore = data;
      this.emitChange();
    } else {
      throw isNotPlainData;
    }
  }

  protected produce(producer: (draft: T) => void): void {
    this.CurrentStore = produce(this.CurrentStore, producer);
  }

  /**
   * Check store is filled and it property has data.
   * @param field - The property name.
   * @returns True if has data else false.
   */
  protected isContainData(field: string): boolean {
    return !!this.CurrentStore && Object.hasOwn(this.CurrentStore, field);
  }

  subscribe = (listener: ListenerType): (() => void) => {
    this._listeners = [...this._listeners, listener];
    return () => {
      this._listeners = this._listeners.filter((l) => l !== listener);
    };
  };

  getSnapshot = (): T => {
    return this.CurrentStore;
  };

  protected emitChange(): void {
    for (const listener of this._listeners) {
      listener();
    }
  }
}

export default Store;
