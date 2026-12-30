import Store from './store';
import type { FormIdGroup } from '@monorepo/types';

type FormLayoutStoreType = Partial<{
  [key: string]: FormIdGroup[];
}>;

class FormLayout extends Store<FormLayoutStoreType> {
  constructor() {
    super({});
  }

  setFormLayout(id: string, formIds: FormIdGroup[]): void {
    this.produce((draft) => {
      draft[id] = formIds;
    });
  }

  deleteFormLayoutItemById(id: string): void {
    this.produce((draft) => {
      delete draft[id];
    });
  }
}

export default new FormLayout();
