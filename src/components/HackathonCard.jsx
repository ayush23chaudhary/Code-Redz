import React from 'react'
import { motion } from 'framer-motion'

export default function HackathonCard({ item }){
  return (
    <motion.div whileHover={{ y:-6 }} className="card">
      <div className="flex items-center justify-between">
        <div>
          <div className="font-semibold">{item.name}</div>
          <div className="text-xs text-gray-400">{item.date}</div>
        </div>
        <div className="text-redz font-bold">{item.achievement}</div>
      </div>
      <p className="text-sm text-gray-300 mt-3">{item.project}</p>
    </motion.div>
  )
}
