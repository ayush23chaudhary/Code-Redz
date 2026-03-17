import React from 'react'
import { motion } from 'framer-motion'

export default function ProjectCard({ project }){
  return (
    <motion.a whileHover={{ scale:1.02 }} className="card block" href={project.demo || project.github} target="_blank" rel="noreferrer">
      <div className="flex items-center justify-between">
        <div>
          <div className="font-semibold text-lg">{project.title}</div>
          <div className="text-xs text-gray-400">{project.stack.join(' · ')}</div>
        </div>
        <div className="text-sm text-gray-400">{project.tag}</div>
      </div>
      <p className="text-sm text-gray-300 mt-3">{project.description}</p>
      <div className="mt-4 flex gap-3">
        {project.github && <a className="text-xs text-gray-200 bg-[rgba(255,255,255,0.03)] px-3 py-1 rounded" href={project.github} target="_blank" rel="noreferrer">GitHub</a>}
        {project.demo && <a className="text-xs text-black bg-redz px-3 py-1 rounded" href={project.demo} target="_blank" rel="noreferrer">Live</a>}
      </div>
    </motion.a>
  )
}
