import { type JSX, useRef, useCallback, useSyncExternalStore, useLayoutEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Row, Col } from 'react-bootstrap';
import { Accordion, List, FormLayout, Button, type FormLayoutRefType } from '@monorepo/components';
import { useComponentDidMount, useEventHandler } from '@monorepo/hooks';
import { useAccordionActionContext } from '@monorepo/contexts';
import { categoryStore } from '@store';
import { getCategories } from '@services/category';
import type { CategoryItemType } from '@interfaces';
import { clsx, getForm } from '@utils';
import { useFormLayout } from '@hooks';
import constants from '@constants';
import './style.scss';

const categorySchema = z.object({
  name: z
    .string()
    .regex(/^[a-zA-Z0-9]+$/, 'Category name must be alphabet letters!')
    .min(25, 'Category name must at least 3 character!'),
  avatar: z
    .instanceof(FileList)
    .refine((files) => files.length > 0, 'Please select a file.')
    .refine(
      (files) => Array.from(files).every((file) => file.size <= constants.MAX_FILE_SIZE),
      'Max file size is 5MB.',
    )
    .refine(
      (files) =>
        Array.from(files).every((file) => constants.ACCEPTED_IMAGE_TYPES.includes(file.type)),
      'Only .jpg, .jpeg, .png, .svg formats are supported.',
    ),
});

type CategoryFormValues = z.infer<typeof categorySchema>;

type CategoryAccordionBodyType = {
  category: CategoryItemType;
};

function CategoryAccordionBody({ category }: CategoryAccordionBodyType): JSX.Element {
  const formRef = useRef<FormLayoutRefType>(null);
  const { id } = category;
  const getFormData = useCallback(() => getForm.bind(null, id)(), [id]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid, isSubmitted, isReady },
  } = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: undefined,
      avatar: undefined,
    },
  });

  const { setAlwayOpen } = useAccordionActionContext();

  const onSubmit = useCallback(async (): Promise<void> => {
    const formData = getFormData();
    if (formData) {
      for (const pair of formData.entries()) {
        console.log(pair[0], pair[1]);
      }
    }
  }, [getFormData]);

  const forms = useFormLayout([
    {
      rows: [
        {
          label: 'Name',
          errorMessage: errors.name?.message || '',
          type: 'text',
          col: {
            lg: 6,
            md: 6,
            sm: 12,
          },
          ...register('name'),
        },
        {
          label: 'Avatar',
          errorMessage: errors.avatar?.message || '',
          multiple: false,
          type: 'file',
          col: {
            lg: 6,
            md: 6,
            sm: 12,
          },
          ...register('avatar'),
        },
      ],
    },
  ]);

  const onSave = useEventHandler(() => {
    formRef.current?.handleSubmit();
    handleSubmit(onSubmit)();
  }, [handleSubmit, onSubmit]);

  const onReset = useEventHandler(() => {
    reset();
    formRef.current?.handleReset();
  }, [reset]);

  useLayoutEffect(() => {
    if (setAlwayOpen) {
      setAlwayOpen(isSubmitted && !isValid);
    }
  }, [isValid, isSubmitted, setAlwayOpen]);

  return (
    <Row>
      <Col sm={12} md={9} lg={9}>
        <FormLayout ref={formRef} formId={id} items={forms} isReady={isReady} />
      </Col>
      <Col sm={12} md={3} lg={3}>
        <div className="d-flex flex-column align-items-center justify-content-center gap-2 h-100">
          <Button variant="danger" className="operation-btn" onClick={onReset}>
            Cancel
          </Button>
          <Button variant="save" className="operation-btn" onClick={onSave}>
            Save
          </Button>
        </div>
      </Col>
    </Row>
  );
}

function Category(): JSX.Element | null {
  const categories = useSyncExternalStore(categoryStore.subscribe, categoryStore.getSnapshot);

  const handleToggle = useCallback((key: string, isOpen: boolean): void => {
    if (isOpen) {
      // TODO
    } else {
      // TODO
    }
  }, []);

  useComponentDidMount({
    action: () => {
      getCategories();
    },
  });

  if (categories.length) {
    return (
      <Accordion activeKey={categories[0].id} onToggle={handleToggle}>
        <List<CategoryItemType>
          items={categories}
          renderItem={(item, index) => (
            <Accordion.Item
              key={item.id}
              eventKey={item.id}
              className={clsx(index !== categories.length - 1 && 'mb-2')}>
              <Accordion.Header>{item.id}</Accordion.Header>
              <Accordion.Body>
                <CategoryAccordionBody category={item} />
              </Accordion.Body>
            </Accordion.Item>
          )}
        />
      </Accordion>
    );
  }
  return null;
}

export default Category;
