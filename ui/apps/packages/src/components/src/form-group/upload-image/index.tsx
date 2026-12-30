/* eslint-disable react-hooks/exhaustive-deps */
import { type JSX, type ChangeEvent, useRef, useMemo, useCallback, useEffect } from 'react';
import { useImmer } from 'use-immer';
import { Form, Card, Col } from 'react-bootstrap';
import removeIconImage from '@monorepo/assets/images/icons/remove-icon.svg';
import { useEventHandler } from '@monorepo/hooks';
import { useFormActionContext, useFormContext } from '@monorepo/contexts';
import { clsx } from '@monorepo/utils';
import { elementTargetInvalid } from '@monorepo/errors';
import type { InputPropsType } from '@monorepo/types';
import './style.scss';

type ImageCardGroupPropsType = {
  images: File[];
  onRemove: (idx: number) => void;
};

type UploadImagePropsType = Omit<InputPropsType, 'id'> & {
  name: string;
  multiple?: boolean;
  value?: File[];
};

/**
 * Transfer the files to FileList, which can be use as value for html input type file element.
 * @param files - The file list.
 * @returns The FileList object.
 */
const transferToFileList = (files: File[]): DataTransfer['files'] => {
  const dataTransfer = new DataTransfer();
  files.forEach((v) => dataTransfer.items.add(v));
  return dataTransfer.files;
};

/**
 * Assign the file list as value of html input type file element.
 * @param files - The file list.
 * @param target - The target element.
 */
const assignToInputFile = (files: File[], target: HTMLInputElement | null): void => {
  if (target) {
    target.files = transferToFileList(files);
  }
};

/**
 * Return an event wrapped by the target element.
 * @param target - The target element.
 * @returns Return an event.
 */
const createEvent = (
  target: HTMLInputElement | null,
): Pick<ChangeEvent<HTMLInputElement>, 'target' | 'currentTarget' | 'type'> => {
  if (target) {
    return {
      target: target,
      currentTarget: target,
      type: 'change',
    };
  }
  throw elementTargetInvalid;
};

function ImageCardGroup({ images, onRemove }: ImageCardGroupPropsType): JSX.Element | null {
  const handleRemove = useEventHandler(
    (_, idx) => {
      onRemove(idx as number);
    },
    [onRemove],
  );

  if (images.length) {
    return (
      <div className="upload-image">
        {images.map((file, idx) => (
          <div key={idx} className="mt-0 shadow">
            <Card className="border-0">
              <Card.Body className="position-relative p-0">
                <Card.Img className="image" src={URL.createObjectURL(file)} />
                <button
                  className="del-image-button position-absolute top-0 end-0 rounded-circle bg-danger border-0 shadow-sm"
                  onClick={(e) => handleRemove(e, idx)}>
                  <img src={removeIconImage} width="100%" height="100%" alt={file.name} />
                </button>
              </Card.Body>
              <Card.Subtitle className="py-1 text-center text-truncate fs-8">
                {file.name}
              </Card.Subtitle>
            </Card>
          </div>
        ))}
      </div>
    );
  }

  return null;
}

function UploadImage({
  ref,
  name,
  multiple,
  label,
  value = [],
  required,
  disabled,
  col,
  errorMessage,
  onChange,
  onBlur,
}: UploadImagePropsType): JSX.Element {
  const wasReset = useFormContext();
  const { undoReset } = useFormActionContext();
  const [imageFileList, setImageFileList] = useImmer<File[]>(value);
  const inputRef = useRef<HTMLInputElement>(null);

  const onOpenFileFolder = useCallback((): void => {
    if (inputRef.current) {
      inputRef.current.click();
    }
  }, []);

  const uploadImageRefCallback = useCallback(
    (input: HTMLInputElement): void => {
      inputRef.current = input;
      ref(input);
    },
    [ref],
  );

  const onFileChanged = useCallback(
    (event: ChangeEvent<HTMLInputElement>): void => {
      const files: File[] = Array.from((event.target as HTMLInputElement).files || []);
      setImageFileList(files);
      onChange(event);
    },
    [onChange],
  );

  const onRemove = useCallback(
    (idx: number): void => {
      setImageFileList((draft) => {
        draft.splice(idx, 1);
        assignToInputFile(draft, inputRef.current);
      });
      onChange(createEvent(inputRef.current));
    },
    [imageFileList, onChange],
  );

  const handleReset = useCallback(() => {
    setImageFileList([]);
    undoReset!();
    if (inputRef.current) {
      inputRef.current.files = null;
    }
  }, []);

  useEffect(() => {
    if (wasReset) {
      handleReset();
    }
  }, [wasReset]);

  useEffect(() => {
    assignToInputFile(imageFileList, inputRef.current);
  }, [imageFileList]);

  const isInvalid = useMemo(() => !!errorMessage, [errorMessage]);

  return (
    <Form.Group as={Col} sm={col.sm} md={col.md} lg={col.lg}>
      <Form.Label className="fw-bold">{label}</Form.Label>
      <div
        role="button"
        className={clsx(
          'upload-image-background overflow-auto bg-white position-relative rounded-2 border border-2 px-2 py-2',
          isInvalid ? 'border-error is-invalid' : 'border-info',
        )}
        onClick={onOpenFileFolder}>
        <input
          ref={uploadImageRefCallback}
          type="file"
          name={name}
          className="d-none"
          accept="image/*"
          required={required}
          disabled={disabled}
          multiple={multiple === undefined ? false : multiple}
          onChange={onFileChanged}
          onBlur={onBlur}
        />
        <ImageCardGroup images={imageFileList} onRemove={onRemove} />
      </div>
      {isInvalid && <div className="invalid-feedback">{errorMessage}</div>}
    </Form.Group>
  );
}

export default UploadImage;
