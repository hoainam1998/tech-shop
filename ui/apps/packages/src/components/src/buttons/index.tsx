import { memo, useMemo, type JSX } from 'react';
import { Button as BsButton } from 'react-bootstrap';
import { clsx } from '@monorepo/utils';
import type { EventHandlerType } from '@monorepo/hooks';
import { inputDataNotInWhiteList } from '@monorepo/errors';

const OWN_BUTTON_VARIANT = {
  SAVE: 'save',
  MAIN: 'main',
} as const;

const BUTTON_VARIANT = {
  ...OWN_BUTTON_VARIANT,
  PRIMARY: 'primary',
  SECONDARY: 'secondary',
  SUCCESS: 'success',
  WARNING: 'warning',
  DANGER: 'danger',
  INFO: 'info',
  LIGHT: 'light',
  DARK: 'dark',
  LINK: 'link',
} as const;

const BUTTON_VARIANT_VALUES = Object.values(BUTTON_VARIANT);
const OWN_BUTTON_VARIANT_VALUES = Object.values(OWN_BUTTON_VARIANT);
type ButtonVariants = (typeof BUTTON_VARIANT_VALUES)[number];
type OwnButtonVariants = (typeof OWN_BUTTON_VARIANT_VALUES)[number];

type ButtonPropsType<V> = {
  variant: V;
  children: React.ReactNode;
  onClick: (e: Parameters<EventHandlerType>[0]) => ReturnType<EventHandlerType>;
  className?: string;
};

/**
 * Throw error if your value is not valid variant.
 * @param whiteList - The list of button variant allowed.
 * @param variant - The button variant.
 */
const checkValidVariant = (whiteList: string[], variant: string): void => {
  if (!whiteList.includes(variant)) {
    throw inputDataNotInWhiteList(variant, whiteList);
  }
};

function OwnButton({
  variant,
  children,
  className,
  onClick,
}: ButtonPropsType<OwnButtonVariants>): JSX.Element {
  checkValidVariant(OWN_BUTTON_VARIANT_VALUES, variant);

  const variantClass = useMemo(() => `btn-${variant}`, [variant]);

  return (
    <button type="button" className={clsx(variantClass, className, 'btn btn-sm')} onClick={onClick}>
      {children}
    </button>
  );
}

function Button({
  variant,
  children,
  className,
  onClick,
}: ButtonPropsType<ButtonVariants>): JSX.Element {
  checkValidVariant(BUTTON_VARIANT_VALUES, variant);

  if (OWN_BUTTON_VARIANT_VALUES.includes(variant as OwnButtonVariants)) {
    return (
      <OwnButton variant={variant as OwnButtonVariants} className={className} onClick={onClick}>
        {children}
      </OwnButton>
    );
  }

  return (
    <BsButton variant={variant} className={className} size="sm" onClick={onClick}>
      {children}
    </BsButton>
  );
}

export default memo(Button);
