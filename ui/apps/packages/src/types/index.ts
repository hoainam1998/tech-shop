/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable no-unused-vars */
import { type JSX } from 'react/jsx-runtime';
import { type RouteProps } from 'react-router';
import type { UUIDTypes } from 'uuid';
import type { UseFormRegisterReturn } from 'react-hook-form';

export type MakeOptional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

export type BaseQueryParameter = {
  signal: AbortSignal;
};

export type RequestPayloadType = Partial<{
  body: Record<string, unknown> | FormData;
  params: Record<string, string>;
}>;

export type AbortRequestHookReturnType = {
  controller: AbortController;
  abort: () => void;
};

export type AbortRequestType = {
  abort: () => void;
};

export type ExtraOptionsType = Partial<{
  showLoading: boolean;
}>;

export type RouteType = RouteProps & {
  children?: RouteType[];
  name?: string;
  isMenuItem?: boolean;
  icon?: any;
  id: UUIDTypes;
  component: () => JSX.Element | null;
};

export type NavigateRouteType = {
  id: RouteType['id'];
  href: string;
  name: string;
  active: boolean;
};

export type EventParameterType = Pick<Event, 'preventDefault' | 'stopPropagation'>;

export type UserLoggedType = {
  userId: UUIDTypes;
  name: string;
  email: string;
  avatar: string;
  sex: number;
  apiKey?: string;
};

export type UserLoggedStoreType = Omit<UserLoggedType, 'apiKey'> & {
  genderPrefix: string;
};

type SizingPrefixType = 'md' | 'lg' | 'sm';

type SizingType = { [key in SizingPrefixType]: number | string };

export type InputPropsType = UseFormRegisterReturn & {
  id: UUIDTypes;
  type: string;
  label: string;
  errorMessage: string;
  col: SizingType;
  placeholder?: string;
  multiple?: boolean;
};

export type FormRow = {
  id: UUIDTypes;
  rows: InputPropsType[];
  className?: string;
};

export type OriginFormRow = Omit<FormRow, 'id' | 'rows'> & {
  id?: FormRow['id'];
  rows: MakeOptional<InputPropsType, 'id'>[];
};

type FormId = {
  id: FormRow['id'];
};

export type FormIdGroup = FormId & {
  rows: FormId[];
};

export type UseComponentMountPropsType = Partial<{
  action: () => void;
  cleanUp: () => void;
}>;
