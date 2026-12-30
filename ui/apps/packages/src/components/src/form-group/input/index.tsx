import { useMemo, type JSX } from 'react';
import { Form, Col } from 'react-bootstrap';
import type { InputPropsType } from '@monorepo/types';

function Input(inputProps: Omit<InputPropsType, 'id'>): JSX.Element {
  const { errorMessage, label, col, ...rest } = inputProps;
  const isInvalid = useMemo(() => !!errorMessage, [errorMessage]);

  return (
    <Form.Group className="input" as={Col} sm={col.sm} md={col.md} lg={col.lg}>
      <Form.Label className="fw-bold">{label}</Form.Label>
      <Form.Control {...rest} size="sm" isInvalid={isInvalid} />
      <Form.Control.Feedback type="invalid">{errorMessage}</Form.Control.Feedback>
    </Form.Group>
  );
}

export default Input;
