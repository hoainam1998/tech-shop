import { useEffect } from 'react';
import { Environments } from '@monorepo/helpers';

/**
 * Run action only one time on development environment.
 * @param action - useEffect function
 * @param cleanUp - useEffect clean up function.
 */
export default function useComponentDidMount(action: () => void, cleanUp: () => void): void {
  useEffect(() => {
    let init = true;
    action();
    return () => {
      if (Environments.IsDevelopment) {
        if (init === false) {
          cleanUp();
        }
        init = false;
      } else {
        cleanUp();
      }
    };
  }, []);
}
