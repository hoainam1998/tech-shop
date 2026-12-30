import { useSyncExternalStore, useMemo, useState } from 'react';
import { v4 as uuid, type UUID } from 'uuid';
import { formLayoutStore } from '@monorepo/stores';
import { useComponentDidMount, useComponentWillMount } from '@monorepo/hooks';
import type { FormRow, FormIdGroup, OriginFormRow } from '@monorepo/types';

/**
 * Extracting form ids from the form layout.
 * @param formRow - The form layout array.
 * @returns The form id array.
 */
const extractFormId = (formRow: OriginFormRow[]): FormIdGroup[] => {
  return formRow.map((form) => {
    return {
      rows: form.rows.map((row) => ({ id: row?.id ?? uuid() })),
      id: form?.id ?? uuid(),
    };
  });
};

/**
 * Return form layout array with consistent id.
 * @param currentFormRow - The form layout array.
 * @param formIdGroup - The form id group.
 * @returns The new form layout array with old id.
 */
const mergingFormLayout = (
  currentFormRow: OriginFormRow[],
  formIdGroup?: FormIdGroup[],
): FormRow[] => {
  if (formIdGroup && formIdGroup.length && currentFormRow && currentFormRow.length) {
    return currentFormRow.map((form, index) => {
      return {
        ...{ ...form, id: formIdGroup[index].id },
        rows: form.rows.map((row, idx) => ({
          ...row,
          id: formIdGroup[index].rows[idx].id,
        })),
      };
    });
  }
  return [];
};

/**
 * Return form layout array with consistent id.
 * @param formRow - The form layout array.
 * @returns The new form layout array with consistent id.
 */
export default function useFormLayout(formRow: OriginFormRow[]): FormRow[] {
  const [id] = useState<UUID>(uuid);
  const formLayoutGroup = useSyncExternalStore(
    formLayoutStore.subscribe,
    formLayoutStore.getSnapshot,
  );

  const formLayout = formLayoutGroup[id];

  useComponentWillMount({
    action: () => {
      formLayoutStore.setFormLayout(id, extractFormId(formRow));
    },
  });

  useComponentDidMount({
    cleanUp: () => {
      formLayoutStore.deleteFormLayoutItemById(id);
    },
  });

  return useMemo(() => mergingFormLayout(formRow, formLayout), [formLayout, formRow]);
}
