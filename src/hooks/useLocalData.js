import { useEffect, useState } from 'react'

// Lightweight local-storage backed state helper.
// seed is the initial array, key should be unique per collection.
export default function useLocalData(key, seed = []){
  const [items, setItems] = useState(() => {
    const raw = typeof window !== 'undefined' ? localStorage.getItem(key) : null
    if(raw){
      try { return JSON.parse(raw) } catch { return seed }
    }
    return seed
  })

  useEffect(() => {
    if(typeof window !== 'undefined'){
      localStorage.setItem(key, JSON.stringify(items))
    }
  }, [key, items])

  const addItem = (item) => setItems(prev => [...prev, { ...item, id: crypto.randomUUID() }])
  const updateItem = (id, next) => setItems(prev => prev.map(i => i.id === id ? { ...i, ...next } : i))
  const removeItem = (id) => setItems(prev => prev.filter(i => i.id !== id))
  const reset = () => setItems(seed)

  return { items, addItem, updateItem, removeItem, reset }
}
