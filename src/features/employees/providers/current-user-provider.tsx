'use client';

import { createContext, ReactNode } from 'react';
import { CurrentUserContextData } from '../models/identity.model';

export const CurrentUserContext = createContext<CurrentUserContextData | undefined>(undefined);

export function CurrentUserProvider({
  children,
  initialContext,
}: {
  children: ReactNode;
  initialContext: CurrentUserContextData;
}) {
  return (
    <CurrentUserContext.Provider value={initialContext}>
      {children}
    </CurrentUserContext.Provider>
  );
}
