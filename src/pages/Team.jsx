import React from 'react'
import team from '../data/teamData'
import TeamCard from '../components/TeamCard'

export default function Team(){
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-semibold mb-6">Team</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {team.map(m => <TeamCard key={m.id} member={m} />)}
      </div>
    </div>
  )
}
