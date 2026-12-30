/* eslint-disable react-hooks/exhaustive-deps */
import { useLayoutEffect, useCallback, useRef } from 'react';
import { Environments } from '@monorepo/helpers';
import type { UseComponentMountPropsType } from '@monorepo/types';

/**
 * Run action only one time on development environment.
 * @param action - useLayoutEffect function
 * @param cleanUp - useLayoutEffect clean up function.
 */
export default function useComponentWillMount({
  action,
  cleanUp,
}: UseComponentMountPropsType): void {
  const isRenderRef = useRef<boolean>(false);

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

  useLayoutEffect(() => {
    if (action) {
      if (Environments.IsDevelopment) {
        if (!isRenderRef.current) {
          actionCaller();
          isRenderRef.current = true;
        }
      } else {
        actionCaller();
      }
    }
    return cleanUpCaller;
  }, []);
}
