import { useCallback, useState, useEffect } from 'react';
import type { AbortRequestHookReturnType } from '@monorepo/types';

const aborts = new Map<number, () => void>();

/**
 * Abort all api request.
 */
export const abortAll = (): void => {
  if (aborts.size) {
    const abortId = Array.from(aborts.keys()).pop();
    if (abortId) {
      const abort = aborts.get(abortId);
      if (abort) {
        abort();
        aborts.delete(abortId);
      }
    }
    abortAll();
  }
};

/**
 * Abort an request signal.
 * @returns Return a controller and abort function attach with it.
 */
export default function useAbortRequest(): AbortRequestHookReturnType {
  const abortId = new Date().getTime();
  const [controller] = useState(() => new AbortController());

  const abort = useCallback(() => {
    controller.abort();
    if (aborts.has(abortId)) {
      aborts.delete(abortId);
    }
  }, [controller]);

  useEffect(() => {
    aborts.set(abortId, abort);
  }, []);

  return {
    controller,
    abort,
  };
}
