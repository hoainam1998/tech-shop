import { categoryStore } from '@store';
import { v4 as uuid } from 'uuid';
import type { CategoryItemType } from '@interfaces';

const dummyCategories: CategoryItemType[] = [
  {
    id: uuid(),
    name: 'category 1',
    avatar: 'avatar 1',
  },
  {
    id: uuid(),
    name: 'category 2',
    avatar: 'avatar 2',
  },
];

const getCategories = () => {
  return new Promise<CategoryItemType[]>((resolve) => {
    setTimeout(() => resolve(dummyCategories), 200);
  }).then((items) => {
    categoryStore.setCategoryItems(items);
    return items;
  });
};

export { getCategories };
