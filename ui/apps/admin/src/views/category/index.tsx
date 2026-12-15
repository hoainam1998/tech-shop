import { type JSX, useCallback } from 'react';
import { v4 as uuid } from 'uuid';
import { Accordion } from '@monorepo/components';
import { useAccordionActionContext } from '@monorepo/contexts';
import { useEventHandler } from '@monorepo/hooks';

const activeKey = uuid();
const itemOneKeyActive = activeKey;
const itemTwoKeyActive = uuid();

function CategoryAccordionHeader(): JSX.Element {
  const handleToggle = useAccordionActionContext();
  const onToggle = useEventHandler(
    (e) => {
      if (handleToggle) {
        handleToggle(e);
      }
    },
    [handleToggle],
  );

  return <button onClick={onToggle}>body</button>;
}

function Category(): JSX.Element {
  const handleToggle = useCallback((key: string, isOpen: boolean) => {
    if (isOpen) {
      // TODO
    } else {
      // TODO
    }
  }, []);

  return (
    <Accordion activeKey={activeKey} onToggle={handleToggle}>
      <Accordion.Item eventKey={itemOneKeyActive}>
        <Accordion.Header>{itemOneKeyActive}</Accordion.Header>
        <Accordion.Body>
          <CategoryAccordionHeader />
        </Accordion.Body>
      </Accordion.Item>
      <Accordion.Item eventKey={itemTwoKeyActive}>
        <Accordion.Header>{itemTwoKeyActive}</Accordion.Header>
        <Accordion.Body>
          <CategoryAccordionHeader />
        </Accordion.Body>
      </Accordion.Item>
    </Accordion>
  );
}

export default Category;
