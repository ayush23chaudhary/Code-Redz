import React from 'react'

const levels = ['bg-[rgba(255,255,255,0.05)]', 'bg-redz/20', 'bg-redz/40', 'bg-redz/70']

export default function ContributionHeatmap({ weeks = 16 }){
  const data = Array.from({ length: weeks }, () =>
    Array.from({ length: 7 }, () => Math.floor(Math.random() * levels.length))
  )

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="font-semibold">Contribution Heatmap</div>
          <div className="text-xs text-gray-400">Synthetic data — replace with GitHub API</div>
        </div>
        <span className="text-xs text-gray-400">Last {weeks} weeks</span>
      </div>
      <div className="flex gap-1 overflow-x-auto pb-2">
        {data.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((level, di) => (
              <div key={di} className={`w-4 h-4 rounded-sm ${levels[level]}`}></div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
