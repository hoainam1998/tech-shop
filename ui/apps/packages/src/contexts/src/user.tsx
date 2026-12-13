/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useSyncExternalStore, type JSX } from 'react';
import { userStore } from '@monorepo/stores';
import type { UserLoggedStoreType } from '@monorepo/types';

const UserContext = createContext<UserLoggedStoreType | null>(null);

const UserDispatchActionContext = createContext<unknown>(null);

type UserProviderPropsType = {
  children: JSX.Element;
};

function UserProvider({ children }: UserProviderPropsType): JSX.Element {
  const user = useSyncExternalStore(userStore.subscribe, userStore.getSnapshot);

  return (
    <UserContext value={user}>
      <UserDispatchActionContext value={{ setUser: userStore.setUser }}>
        {children}
      </UserDispatchActionContext>
    </UserContext>
  );
}

export function useUser(): UserLoggedStoreType | null {
  return useContext(UserContext);
}

export function useUserDispatchAction(): unknown {
  return useContext(UserDispatchActionContext);
}

export default UserProvider;
