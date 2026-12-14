import { useState } from 'react'
import { addressesDemo, ordersDemo, products, profileDemo } from '../data/demo.js'

export function useAccountState(fixture) {
  const [profile, saveProfile] = useState(profileDemo)
  const [favorites, setFavorites] = useState(fixture === 'empty' ? [] : products)
  const [addresses, setAddresses] = useState(fixture === 'empty' ? [] : addressesDemo)

  function removeFavorite(id) {
    setFavorites(current => current.filter(product => product.id !== id))
  }

  function saveAddress(address) {
    setAddresses(current => {
      const next = { ...address, id: address.id || crypto.randomUUID() }
      const entry = current.find(item => item.id === next.id)
      if (!current.length) next.primary = true
      const updated = entry ? current.map(item => item.id === next.id ? next : item) : [...current, next]
      if (next.primary) return updated.map(item => ({ ...item, primary: item.id === next.id }))
      if (updated.some(item => item.primary)) return updated
      return updated.map((item, index) => ({ ...item, primary: index === 0 }))
    })
  }

  function removeAddress(id) {
    setAddresses(current => {
      const next = current.filter(address => address.id !== id)
      if (!next.some(address => address.primary) && next.length) next[0] = { ...next[0], primary: true }
      return next
    })
  }

  function setDefaultAddress(id) {
    setAddresses(current => current.map(address => ({ ...address, primary: address.id === id })))
  }

  const orders = fixture === 'empty' ? [] : ordersDemo
  return { profile, saveProfile, favorites, removeFavorite, addresses, saveAddress, removeAddress, setDefaultAddress, orders }
}
