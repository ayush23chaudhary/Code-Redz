import React, { useEffect, useState } from 'react'

export default function SpotlightCursor(){
  const [pos, setPos] = useState({ x: 50, y: 50 })

  useEffect(() => {
    const move = (e) => {
      const x = (e.clientX / window.innerWidth) * 100
      const y = (e.clientY / window.innerHeight) * 100
      setPos({ x, y })
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-20 transition-[background] duration-150"
      style={{
        background: `radial-gradient(600px at ${pos.x}% ${pos.y}%, rgba(255,45,45,0.14), transparent 60%)`
      }}
    />
  )
}
