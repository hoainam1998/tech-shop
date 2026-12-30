/* eslint-disable react-refresh/only-export-components */
import {
  useState,
  useCallback,
  useContext,
  createContext,
  useImperativeHandle,
  type JSX,
} from 'react';

type FormActionContextType = Partial<{
  reset: () => void;
  undoReset: () => void;
}>;

export type FormProviderRefType = Required<FormActionContextType>;

type FormProviderPropsType = {
  children: JSX.Element;
  ref: React.Ref<FormProviderRefType>;
};

const FormContext = createContext<boolean>(false);
const FormActionContext = createContext<FormActionContextType>({});

export default function FormProvider({ ref, children }: FormProviderPropsType) {
  const [wasReset, setWasReset] = useState<boolean>(false);

  const reset = useCallback((): void => {
    setWasReset(true);
  }, []);

  const undoReset = useCallback((): void => {
    setWasReset(false);
  }, []);

  useImperativeHandle(ref, () => {
    return {
      reset,
      undoReset,
    };
  }, [reset, undoReset]);

  return (
    <FormContext.Provider value={wasReset}>
      <FormActionContext.Provider value={{ reset, undoReset }}>
        {children}
      </FormActionContext.Provider>
    </FormContext.Provider>
  );
}

export function useFormContext(): boolean {
  return useContext(FormContext);
}

export function useFormActionContext(): FormActionContextType {
  return useContext(FormActionContext);
}
