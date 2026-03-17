import React from 'react'

const posts = [
  {id:1, title:'Winning Global Hack 2025', excerpt:'How we built HackAI in 36 hours...'},
  {id:2, title:'CP Warmup Guide', excerpt:'Tips and daily routines to improve rating.'}
]

export default function Blog(){
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-semibold mb-6">Blog</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {posts.map(p=> (
          <div key={p.id} className="card">
            <div className="font-semibold">{p.title}</div>
            <p className="text-sm text-gray-300 mt-2">{p.excerpt}</p>
            <div className="mt-3">
              <a href="#" className="text-sm text-redz">Read more →</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
