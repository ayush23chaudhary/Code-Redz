import React from 'react'
import HeroSection from '../components/HeroSection'
import ProjectCard from '../components/ProjectCard'
import TeamCard from '../components/TeamCard'
import CPStats from '../components/CPStats'
import ContributionHeatmap from '../components/ContributionHeatmap'
import Leaderboard from '../components/Leaderboard'
import projects from '../data/projectData'
import team from '../data/teamData'
import hackathons from '../data/hackathonData'

export default function Home(){
  const stats = [
    {label:'Hackathons', value: hackathons.length},
    {label:'Projects', value: projects.length},
    {label:'Problems Solved', value: 1234},
    {label:'Members', value: team.length}
  ]

  const cpData = {
    labels: ['Alice','Bob','Charlie','You'],
    solved: [120, 95, 80, 60]
  }

  const leaderboard = [
    { name:'Aayush', platform:'Codeforces', points: 2134, badge:'Expert' },
    { name:'Rina', platform:'LeetCode', points: 1900, badge:'Knight' },
    { name:'Samir', platform:'GFG', points: 1780, badge:'Top 1%' },
    { name:'You', platform:'Codeforces', points: 1600, badge:'Pupil' }
  ]

  return (
    <div className="overflow-hidden">
      <HeroSection />

      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map(s=> (
            <div key={s.label} className="card text-center">
              <div className="text-2xl font-bold">{s.value}</div>
              <div className="text-sm text-gray-400">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-semibold">Projects</h3>
          <a href="/projects" className="text-sm text-gray-300 hover:text-redz">See all</a>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map(p=> <ProjectCard key={p.id} project={p} />)}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-6">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-2xl font-semibold">Competitive Programming</h3>
            <CPStats data={cpData} />
            <Leaderboard entries={leaderboard} />
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold">Team</h3>
            <div className="space-y-4">
              {team.map(m=> <TeamCard key={m.id} member={m} />)}
            </div>
            <ContributionHeatmap />
          </div>
        </div>
      </section>
    </div>
  )
}
