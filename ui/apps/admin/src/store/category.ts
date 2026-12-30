import Store from '@monorepo/stores';
import type { CategoryItemType } from '@interfaces';

class CategoryStore extends Store<CategoryItemType[]> {
  constructor() {
    super([]);
  }

  setCategoryItems(categories: CategoryItemType[]) {
    this.CurrentStore = categories;
  }
}

export default new CategoryStore();
