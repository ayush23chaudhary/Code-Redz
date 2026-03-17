import React from 'react'
import { motion } from 'framer-motion'

export default function Leaderboard({ entries = [] }){
  return (
    <div className="card">
      <div className="font-semibold mb-3">Live CP Leaderboard</div>
      <div className="space-y-2">
        {entries.map((e, idx) => (
          <motion.div
            key={e.name}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="flex items-center justify-between bg-[rgba(255,255,255,0.02)] rounded px-3 py-2"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-redz/20 text-redz flex items-center justify-center font-semibold">{idx+1}</div>
              <div>
                <div className="font-medium">{e.name}</div>
                <div className="text-xs text-gray-400">{e.platform}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-semibold text-redz">{e.points} pts</div>
              <div className="text-xs text-gray-400">{e.badge}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
