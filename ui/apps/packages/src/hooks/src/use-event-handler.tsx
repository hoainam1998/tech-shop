/* eslint-disable react-hooks/use-memo */
import { useCallback, type DependencyList } from 'react';

type CustomEvent = Pick<Event, 'preventDefault' | 'stopPropagation'>;
type EventHandlerType = (e?: CustomEvent) => void;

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
  return useCallback((e: CustomEvent) => {
    e.preventDefault();
    e.stopPropagation();
    eventHandler(e);
  }, dependencies);
}
