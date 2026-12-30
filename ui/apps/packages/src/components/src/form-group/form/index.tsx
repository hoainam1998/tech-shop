import { type JSX, useState, useCallback, useRef, useImperativeHandle } from 'react';
import { Form, Row } from 'react-bootstrap';
import { FormProvider, type FormProviderRefType } from '@monorepo/contexts';
import { List, FormControl } from '@monorepo/components';
import type { InputPropsType, FormRow } from '@monorepo/types';

export type FormLayoutRefType = {
  handleSubmit: () => void;
  handleReset: () => void;
};

type FormLayoutPropsType = {
  ref: React.Ref<FormLayoutRefType>;
  formId: string;
  items: FormRow[];
  isReady: boolean;
};

function FormLayout({ ref, formId, items, isReady }: FormLayoutPropsType): JSX.Element | null {
  const [validated, setValidated] = useState<boolean>(false);
  const formRef = useRef<FormProviderRefType>(null);

  const handleSubmit = useCallback(() => {
    setValidated(true);
  }, []);

  const handleReset = useCallback(() => {
    if (formRef.current) {
      formRef.current.reset();
    }
  }, []);

  useImperativeHandle(ref, () => {
    return {
      handleSubmit,
      handleReset,
    };
  }, [handleSubmit, handleReset]);

  if (items.length && isReady) {
    return (
      <FormProvider ref={formRef}>
        <Form className="form" id={formId} noValidate validated={validated}>
          <List<FormRow>
            items={items}
            renderItem={({ className, id, rows }) => (
              <Row key={id} className={className}>
                <List<InputPropsType>
                  items={rows}
                  renderItem={({ id, ...rest }) => <FormControl key={id} {...rest} />}
                />
              </Row>
            )}
          />
        </Form>
      </FormProvider>
    );
  }
  return null;
}

export default FormLayout;
