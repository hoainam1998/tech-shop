import type { JSX } from 'react/jsx-runtime';
import type { UUIDTypes } from 'uuid';

type Item<T> = T & {
  id: UUIDTypes;
};

type ListProps<T> = {
  items: Item<T>[];
  renderItem: (item: T, index?: number) => JSX.Element;
};

function List<T>({ items, renderItem }: ListProps<T>): JSX.Element {
  return <>{items.map((item, index) => renderItem(item, index))}</>;
}

export default List;
