/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useCallback } from 'react';
import { Environments } from '@monorepo/helpers';
import { type UseComponentMountPropsType } from '@monorepo/types';

/**
 * Run action only one time on development environment.
 * @param action - useEffect function
 * @param cleanUp - useEffect clean up function.
 */
export default function useComponentDidMount({
  action,
  cleanUp,
}: UseComponentMountPropsType): void {
  const actionCaller = useCallback(() => {
    if (action) {
      action();
    }
  }, [action]);

  const cleanUpCaller = useCallback(() => {
    if (cleanUp) {
      cleanUp();
    }
  }, [cleanUp]);

  useEffect(() => {
    let init = true;
    actionCaller();
    if (cleanUp) {
      return () => {
        if (Environments.IsDevelopment) {
          if (init === false) {
            cleanUpCaller();
          }
          init = false;
        } else {
          cleanUpCaller();
        }
      };
    }
  }, []);
}
