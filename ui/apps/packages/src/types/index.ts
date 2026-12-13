/* eslint-disable @typescript-eslint/no-explicit-any */
import { type JSX } from 'react/jsx-runtime';
import { type RouteProps } from 'react-router';
import type { UUIDTypes } from 'uuid';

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
  component: () => JSX.Element;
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
