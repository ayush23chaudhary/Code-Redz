import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const baseActions = [
  { label: 'Go to Home', type: 'route', value: '/' },
  { label: 'View Projects', type: 'route', value: '/projects' },
  { label: 'Hackathons', type: 'route', value: '/hackathons' },
  { label: 'Competitive Programming', type: 'route', value: '/cp' },
  { label: 'Team', type: 'route', value: '/team' },
  { label: 'Blog', type: 'route', value: '/blog' },
  { label: 'Join Us', type: 'route', value: '/join' },
  { label: 'Admin Panel', type: 'route', value: '/admin' },
  { label: 'GitHub Org', type: 'link', value: 'https://github.com/coderedz' },
]

export default function CommandPalette({ open, onClose }){
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const actions = useMemo(() => {
    const q = query.toLowerCase()
    return baseActions.filter(a => a.label.toLowerCase().includes(q))
  }, [query])

  useEffect(() => {
    if(!open) return
    const handler = (e) => {
      if(e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [open, onClose])

  const run = (action) => {
    if(action.type === 'route') navigate(action.value)
    if(action.type === 'link') window.open(action.value, '_blank')
    onClose()
  }

  if(!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 backdrop-blur-[2px] bg-black/50">
      <div className="w-full max-w-xl bg-[#0d0d0f] border border-[rgba(255,255,255,0.08)] rounded-2xl shadow-2xl">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-[rgba(255,255,255,0.05)]">
          <span className="text-xs text-gray-500">⌘K</span>
          <input
            autoFocus
            value={query}
            onChange={e=>setQuery(e.target.value)}
            placeholder="Jump to anything..."
            className="w-full bg-transparent outline-none text-sm text-gray-100"
          />
          <button onClick={onClose} className="text-gray-500 hover:text-redz text-sm">Esc</button>
        </div>
        <div className="max-h-72 overflow-y-auto">
          {actions.length === 0 && <div className="px-4 py-3 text-xs text-gray-500">No matches</div>}
          {actions.map((a, idx) => (
            <button
              key={a.label}
              onClick={()=>run(a)}
              className="w-full text-left px-4 py-3 hover:bg-[rgba(255,255,255,0.04)] flex items-center justify-between"
            >
              <div>
                <div className="text-sm text-gray-100">{a.label}</div>
                <div className="text-[11px] text-gray-500">{a.type === 'route' ? 'Navigate' : 'Open link'}</div>
              </div>
              <div className="text-[11px] text-gray-500">↵</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
