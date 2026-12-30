/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-hooks/use-memo */
import { useCallback, type DependencyList } from 'react';

export type EventHandlerType = (event: React.SyntheticEvent<Element, Event>, rest: unknown) => void;

/**
 * Customizing event handler to void event lift to parent or run default behavior.
 * @param eventHandler - The real event handler.
 * @param dependencies - The dependencies list.
 * @returns - The new event handler wrapped by useCallback.
 */
export default function useEventHandler(
  eventHandler: EventHandlerType,
  dependencies: DependencyList,
) {
  return useCallback((e: React.SyntheticEvent<Element, Event>, rest?: unknown): void => {
    e.preventDefault();
    e.stopPropagation();
    eventHandler(e, rest);
  }, dependencies);
}
