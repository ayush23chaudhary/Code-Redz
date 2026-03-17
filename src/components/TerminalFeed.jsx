import React, { useEffect, useState } from 'react'

const defaultLines = [
  'initializing coderedz',
  'loading projects',
  'warming up compilers',
  'spinning up ai agents',
  'ready to build'
]

export default function TerminalFeed({ lines = defaultLines }){
  const [visible, setVisible] = useState([])

  useEffect(() => {
    setVisible([])
    lines.forEach((line, idx) => {
      setTimeout(() => {
        setVisible(curr => [...curr, line])
      }, 600 * idx)
    })
  }, [lines])

  return (
    <div className="card bg-black/50 border border-[rgba(255,255,255,0.06)] mono text-sm text-green-300">
      <div className="text-gray-400 text-xs mb-2">/opt/coderedz/terminal</div>
      <div className="space-y-1">
        {visible.map((line, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="text-redz">$</span>
            <span className="typing-caret">{line}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
