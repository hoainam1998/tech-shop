import { useContext, createContext } from 'react';
import { useAccordionButton } from 'react-bootstrap';
import AccordionContext, { type AccordionContextValue } from 'react-bootstrap/AccordionContext';

type OnAccordionToggleType = (eventKey: string, isOpen: boolean) => void;
type AccordionActionContextType = ReturnType<typeof useAccordionButton> | null;
type AccordionToggleContextType = OnAccordionToggleType | null;

const AccordionActionContext = createContext<ReturnType<typeof useAccordionButton> | null>(null);
const AccordionToggleContext = createContext<AccordionToggleContextType>(null);

export function useAccordionActionContext(): AccordionActionContextType {
  return useContext(AccordionActionContext);
}

export function useAccordionToggleContext(): AccordionToggleContextType {
  return useContext(AccordionToggleContext);
}

export function useAccordionContext(): AccordionContextValue {
  return useContext(AccordionContext);
}

export { AccordionToggleContext, AccordionActionContext };
