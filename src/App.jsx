import React, { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Hackathons from './pages/Hackathons'
import CompetitiveProgramming from './pages/CompetitiveProgramming'
import Team from './pages/Team'
import Blog from './pages/Blog'
import JoinUs from './pages/JoinUs'
import Admin from './pages/Admin'
import CommandPalette from './components/CommandPalette'
import SpotlightCursor from './components/SpotlightCursor'

const pageTransition = {
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
}

export default function App(){
  const location = useLocation()
  const [paletteOpen, setPaletteOpen] = useState(false)

  useEffect(() => {
    const handler = (e) => {
      if((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k'){
        e.preventDefault()
        setPaletteOpen(true)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])
  return (
    <div className="min-h-screen flex flex-col relative">
      <SpotlightCursor />
      <Navbar onOpenPalette={()=>setPaletteOpen(true)} />
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<MotionWrapper><Home/></MotionWrapper>} />
          <Route path="/projects" element={<MotionWrapper><Projects/></MotionWrapper>} />
          <Route path="/hackathons" element={<MotionWrapper><Hackathons/></MotionWrapper>} />
          <Route path="/cp" element={<MotionWrapper><CompetitiveProgramming/></MotionWrapper>} />
          <Route path="/team" element={<MotionWrapper><Team/></MotionWrapper>} />
          <Route path="/blog" element={<MotionWrapper><Blog/></MotionWrapper>} />
          <Route path="/join" element={<MotionWrapper><JoinUs/></MotionWrapper>} />
          <Route path="/admin" element={<MotionWrapper><Admin/></MotionWrapper>} />
        </Routes>
      </AnimatePresence>
      <CommandPalette open={paletteOpen} onClose={()=>setPaletteOpen(false)} />
      <button
        onClick={()=>setPaletteOpen(true)}
        className="fixed bottom-6 right-6 px-4 py-3 rounded-full bg-redz text-black shadow-xl shadow-redz/30 hover:-translate-y-0.5 transition"
      >
        Quick Actions (⌘/Ctrl + K)
      </button>
      <Footer />
    </div>
  )
}

function MotionWrapper({ children }){
  return (
    <motion.main
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.32 }}
      className="flex-1"
    >
      {children}
    </motion.main>
  )
}
