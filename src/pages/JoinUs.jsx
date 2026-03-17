import React, { useState } from 'react'

export default function JoinUs(){
  const [form, setForm] = useState({name:'', college:'', skills:'', github:'', why:''})
  const [sent, setSent] = useState(false)

  function onSubmit(e){
    e.preventDefault()
    console.log('application', form)
    setSent(true)
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-semibold mb-6">Join Code Redz</h2>
      {sent ? (
        <div className="card">Thanks! Your application has been received.</div>
      ) : (
        <form onSubmit={onSubmit} className="card space-y-4">
          <div>
            <label className="text-sm">Name</label>
            <input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="w-full mt-2 p-3 rounded bg-[rgba(255,255,255,0.02)]" />
          </div>
          <div>
            <label className="text-sm">College</label>
            <input value={form.college} onChange={e=>setForm({...form,college:e.target.value})} className="w-full mt-2 p-3 rounded bg-[rgba(255,255,255,0.02)]" />
          </div>
          <div>
            <label className="text-sm">Skills (comma separated)</label>
            <input value={form.skills} onChange={e=>setForm({...form,skills:e.target.value})} className="w-full mt-2 p-3 rounded bg-[rgba(255,255,255,0.02)]" />
          </div>
          <div>
            <label className="text-sm">GitHub</label>
            <input value={form.github} onChange={e=>setForm({...form,github:e.target.value})} className="w-full mt-2 p-3 rounded bg-[rgba(255,255,255,0.02)]" />
          </div>
          <div>
            <label className="text-sm">Why do you want to join Code Redz?</label>
            <textarea value={form.why} onChange={e=>setForm({...form,why:e.target.value})} className="w-full mt-2 p-3 rounded bg-[rgba(255,255,255,0.02)]" rows={4} />
          </div>
          <div className="flex justify-end">
            <button className="px-4 py-2 bg-redz text-black rounded">Apply</button>
          </div>
        </form>
      )}
    </div>
  )
}
