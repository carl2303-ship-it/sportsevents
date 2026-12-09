'use client'

import { createContext, useContext, type ReactNode } from 'react'

const StoreHostContext = createContext(false)

/** SSR-aware: true when the request Host is store.padel1.app. */
export function StoreHostProvider({
  ssrStoreHost,
  children,
}: {
  ssrStoreHost: boolean
  children: ReactNode
}) {
  return (
    <StoreHostContext.Provider value={ssrStoreHost}>
      {children}
    </StoreHostContext.Provider>
  )
}

export function useSsrStoreHost(): boolean {
  return useContext(StoreHostContext)
}
