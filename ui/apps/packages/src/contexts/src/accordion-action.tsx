import { useContext, createContext } from 'react';
import { useAccordionButton } from 'react-bootstrap';
import AccordionContext, { type AccordionContextValue } from 'react-bootstrap/AccordionContext';

type OnAccordionToggleType = (eventKey: string, isOpen: boolean) => void;
type AccordionActionContextType = Partial<{
  handleToggle: ReturnType<typeof useAccordionButton>;
  setAlwayOpen: React.Dispatch<React.SetStateAction<boolean>>;
  alwayOpen: boolean;
}>;
type AccordionToggleContextType = OnAccordionToggleType | null;

const AccordionActionContext = createContext<AccordionActionContextType>({});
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
