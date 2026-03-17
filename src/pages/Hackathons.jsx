import React from 'react'
import hackathons from '../data/hackathonData'
import HackathonCard from '../components/HackathonCard'

export default function Hackathons(){
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-semibold mb-6">Hackathons</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {hackathons.map(h => <HackathonCard key={h.id} item={h} />)}
      </div>
    </div>
  )
}
