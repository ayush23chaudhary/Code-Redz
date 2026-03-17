import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const items = [
  {to:'/', label:'Home'},
  {to:'/projects', label:'Projects'},
  {to:'/hackathons', label:'Hackathons'},
  {to:'/cp', label:'CP'},
  {to:'/team', label:'Team'},
  {to:'/blog', label:'Blog'},
  {to:'/join', label:'Join Us'},
  {to:'/admin', label:'Admin'},
]

export default function Navbar({ onOpenPalette }){
  return (
    <nav className="sticky top-0 z-40 backdrop-blur-md bg-[rgba(10,10,10,0.6)] border-b border-[rgba(255,255,255,0.02)]">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-redz flex items-center justify-center text-black font-bold">CR</div>
          <div>
            <div className="text-sm font-semibold">Code Redz</div>
            <div className="text-xs text-gray-400">We Build. We Compete. We Innovate.</div>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {items.map(i => (
            <NavLink key={i.to} to={i.to} className={({isActive}) => `text-sm ${isActive? 'text-redz font-semibold' : 'text-gray-300 hover:text-redz'}`} >{i.label}</NavLink>
          ))}
          <button onClick={onOpenPalette} className="text-xs px-3 py-1 rounded border border-[rgba(255,255,255,0.05)] hover:border-redz/60">⌘K Palette</button>
        </div>

        <div className="md:hidden text-gray-300">{/* mobile menu placeholder */}
          <button className="px-3 py-1 border rounded border-[rgba(255,255,255,0.04)]">Menu</button>
        </div>
      </div>
    </nav>
  )
}
