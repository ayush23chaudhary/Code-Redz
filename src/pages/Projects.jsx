import React, { useState } from 'react'
import projectsData from '../data/projectData'
import ProjectCard from '../components/ProjectCard'

const filters = ['All','AI','Web','Blockchain','ML','Hackathon']

export default function Projects(){
  const [filter, setFilter] = useState('All')
  const list = projectsData.filter(p => filter === 'All' ? true : p.tag === filter)

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-semibold mb-4">Projects</h2>
      <div className="flex gap-3 mb-6">
        {filters.map(f=> <button key={f} onClick={()=>setFilter(f)} className={`px-3 py-1 rounded ${filter===f? 'bg-redz text-black':'bg-[rgba(255,255,255,0.02)] text-gray-300'}`}>{f}</button>)}
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {list.map(p=> <ProjectCard key={p.id} project={p} />)}
      </div>
    </div>
  )
}
