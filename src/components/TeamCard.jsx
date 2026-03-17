import React from 'react'
import { motion } from 'framer-motion'

export default function TeamCard({ member }){
  return (
    <motion.div whileHover={{ y:-6 }} className="card">
      <div className="flex items-center gap-4">
        <img src={member.avatar} alt={member.name} className="w-16 h-16 rounded-full object-cover" />
        <div>
          <div className="font-semibold">{member.name}</div>
          <div className="text-xs text-gray-400">{member.role}</div>
        </div>
      </div>
      <div className="mt-4 text-sm text-gray-300">{member.bio}</div>
      <div className="mt-3 flex items-center gap-3">
        {member.skills.map(s=> <span key={s} className="text-xs px-2 py-1 rounded bg-[rgba(255,255,255,0.03)]">{s}</span>)}
      </div>
      <div className="mt-4 flex gap-3">
        {member.github && <a href={member.github} className="text-sm text-gray-300 hover:text-redz">GitHub</a>}
        {member.linkedin && <a href={member.linkedin} className="text-sm text-gray-300 hover:text-redz">LinkedIn</a>}
      </div>
    </motion.div>
  )
}
