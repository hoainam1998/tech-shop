import { memo, type JSX } from 'react';
import type { EventParameterType } from '@monorepo/types';

type ButtonComponentPropsType = {
  onClick: (e: EventParameterType) => void;
};

export default memo(function ButtonComponent({ onClick }: ButtonComponentPropsType): JSX.Element {
  return (
    <button data-testid="1111" className="ts-bg-primary" onClick={onClick}>
      tesfft hh
    </button>
  );
});
