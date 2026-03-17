import React from 'react'
import CPStats from '../components/CPStats'

export default function CompetitiveProgramming(){
  const cpData = {
    labels: ['Alice','Bob','Charlie','You'],
    solved: [120, 95, 80, 60]
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-semibold mb-6">Competitive Programming Dashboard</h2>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <CPStats data={cpData} />
        </div>
        <div className="card">
          <div className="font-semibold">Platform Badges</div>
          <div className="mt-4 flex flex-col gap-3">
            <div className="text-sm">Codeforces: <span className="font-bold text-redz">2100</span></div>
            <div className="text-sm">LeetCode: <span className="font-bold text-redz">850+</span></div>
            <div className="text-sm">GFG: <span className="font-bold text-redz">Top Contributor</span></div>
          </div>
        </div>
      </div>
    </div>
  )
}
