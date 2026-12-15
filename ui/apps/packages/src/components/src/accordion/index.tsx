import { type JSX, useMemo, Children, cloneElement, type ReactNode } from 'react';
import { useAccordionButton } from 'react-bootstrap';
import Accordion from 'react-bootstrap/Accordion';
import Card from 'react-bootstrap/Card';
import {
  AccordionActionContext,
  AccordionToggleContext,
  useAccordionActionContext,
  useAccordionContext,
  useAccordionToggleContext,
} from '@monorepo/contexts';
import { clsx } from '@monorepo/utils';
import { useEventHandler } from '@monorepo/hooks';
import { accordionComponentInvalid } from '@monorepo/errors';

type AccordionItemPropsType = {
  children: JSX.Element[];
  eventKey: string;
  className?: string;
};

type AccordionHeaderPropsType = {
  children: React.ReactNode;
};

type AccordionBodyPropsType = AccordionHeaderPropsType;

type AccordionPropsType = {
  children: JSX.Element[] | JSX.Element;
  activeKey: string;
  onToggle: (key: string, isOpen: boolean) => void;
};

function Item({ children, eventKey, className }: AccordionItemPropsType): JSX.Element | null {
  let header: JSX.Element | null = null;
  let body: JSX.Element | null = null;

  Children.forEach(children, (child) => {
    switch (child.type.name) {
      case Body.name:
        body = child;
        break;
      case Header.name:
        header = child;
        break;
      default:
        throw accordionComponentInvalid(child.type.name);
    }
  });

  const { activeEventKey } = useAccordionContext();
  const handleToggle = useAccordionToggleContext();
  const isCurrentEventKey = useMemo(() => activeEventKey === eventKey, [activeEventKey, eventKey]);

  const decoratedOnClick = useAccordionButton(eventKey, () => {
    if (handleToggle) {
      handleToggle(eventKey, activeEventKey !== eventKey);
    }
  });

  if (!header || !body) {
    return null;
  }

  return (
    <AccordionActionContext.Provider value={decoratedOnClick}>
      <Card className={clsx(className, 'border-main border-2 overflow-hidden')}>
        <Card.Header
          className={clsx(isCurrentEventKey && 'border-bottom border-main', 'px-0 py-0')}>
          <AccordionItemHeader isActive={isCurrentEventKey}>{header}</AccordionItemHeader>
        </Card.Header>
        <Accordion.Collapse eventKey={eventKey}>
          <Card.Body>{body}</Card.Body>
        </Accordion.Collapse>
      </Card>
    </AccordionActionContext.Provider>
  );
}

function AccordionItemHeader({ children, isActive }): JSX.Element {
  const handleToggle = useAccordionActionContext();
  const onToggle = useEventHandler(
    (e) => {
      if (handleToggle) {
        handleToggle(e);
      }
    },
    [handleToggle],
  );

  return (
    <div
      role="button"
      className={clsx(
        'py-2 px-3 overflow-hidden',
        isActive ? 'ts-bg-primary text-white' : 'bg-body-secondary',
      )}
      onClick={onToggle}>
      {children}
    </div>
  );
}

function Header({ children }: AccordionHeaderPropsType): ReactNode {
  return children;
}

function Body({ children }: AccordionBodyPropsType): ReactNode {
  return children;
}

function AccordionGroup({ children, activeKey, onToggle }: AccordionPropsType): JSX.Element {
  const itemCount = Children.count(children);
  const items = Children.map(children, (child, index) => {
    return index === itemCount - 1 ? child : cloneElement(child, { className: 'mb-1' });
  });

  return (
    <AccordionToggleContext.Provider value={onToggle}>
      <Accordion defaultActiveKey={activeKey}>{items}</Accordion>
    </AccordionToggleContext.Provider>
  );
}

AccordionGroup.Header = Header;
AccordionGroup.Body = Body;
AccordionGroup.Item = Item;

export default AccordionGroup;
