
import { createContext, useContext, useState } from 'react'
import { useAccountState } from '../hooks/useAccountState.js'

const AccountContext = createContext(null)

export function AccountProvider({ children }) {
  const fixture = new URLSearchParams(window.location.search).get('demo')

  const state = useAccountState(fixture)

  const [product, setProduct] = useState(null)

  return (
    <AccountContext.Provider
      value={{
        state,
        fixture,
        product,
        setProduct,
        onProduct: setProduct
      }}
    >
      {children}
    </AccountContext.Provider>
  )
}

export function useAccount() {
  const context = useContext(AccountContext)

  if (!context) {
    throw new Error('useAccount must be used inside AccountProvider')
  }

  return context
}
