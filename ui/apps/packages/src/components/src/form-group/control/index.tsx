import { type JSX } from 'react';
import Input from '../input';
import UploadImage from '../upload-image';
import type { InputPropsType } from '@monorepo/types';

function FormControl(inputProps: Omit<InputPropsType, 'id'>): JSX.Element {
  const { type } = inputProps;

  switch (type) {
    case 'file':
      return <UploadImage {...inputProps} value={[]} />;
    default: {
      return <Input {...inputProps} />;
    }
  }
}

export default FormControl;
