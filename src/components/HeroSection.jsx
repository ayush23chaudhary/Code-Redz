import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import AnimatedBackground from './AnimatedBackground'
import TerminalFeed from './TerminalFeed'

const typeTarget = 'We Build. We Compete. We Innovate.'

export default function HeroSection(){
  const [typed, setTyped] = useState('')

  useEffect(() => {
    let i = 0
    const id = setInterval(() => {
      setTyped(typeTarget.slice(0, i + 1))
      i++
      if (i >= typeTarget.length) clearInterval(id)
    }, 35)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="relative overflow-hidden">
      <AnimatedBackground />
      <div className="max-w-6xl mx-auto px-6 py-24 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <motion.h1 initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{duration:0.5}} className="text-5xl md:text-6xl font-extrabold mono tracking-tight">
              <span className="text-redz">Code</span> <span className="text-gray-100">Redz</span>
            </motion.h1>
            <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.15}} className="mt-4 text-gray-300 text-lg typing-caret">{typed}</motion.p>

            <div className="mt-6 flex gap-4">
              <a href="/projects" className="px-4 py-2 rounded-md bg-redz text-black font-semibold shadow-lg shadow-redz/20">View Projects</a>
              <a href="/join" className="px-4 py-2 rounded-md border border-[rgba(255,255,255,0.08)] text-gray-200 hover:border-redz/60">Join Team</a>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              {[['Hackathons', '12+'], ['Projects', '25+'], ['Contributors', '18'], ['Problems Solved','1200+']].map(([k,v]) => (
                <div key={k} className="glass rounded-lg px-4 py-3 flex items-center justify-between border border-[rgba(255,255,255,0.06)]">
                  <span className="text-gray-300">{k}</span>
                  <span className="text-redz font-semibold">{v}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="card">
              <div className="text-sm text-gray-300 mb-3">Live Terminal</div>
              <TerminalFeed />
            </div>
            <div className="card flex items-center justify-between bg-[rgba(255,255,255,0.02)]">
              <div>
                <div className="text-sm text-gray-400">Status</div>
                <div className="font-semibold">Systems nominal</div>
              </div>
              <div className="w-10 h-10 rounded-full bg-redz/20 border border-redz/40 pulse-border"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
