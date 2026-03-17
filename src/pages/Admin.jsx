import React, { useState } from 'react'
import useLocalData from '../hooks/useLocalData'
import projectsSeed from '../data/projectData'
import teamSeed from '../data/teamData'
import hackathonsSeed from '../data/hackathonData'

const tabs = ['Projects','Team','Hackathons']

export default function Admin(){
  const [tab, setTab] = useState('Projects')
  const projects = useLocalData('admin-projects', projectsSeed)
  const team = useLocalData('admin-team', teamSeed)
  const hacks = useLocalData('admin-hacks', hackathonsSeed)

  const collections = {
    Projects: { ...projects, columns: ['title','tag','description'] },
    Team: { ...team, columns: ['name','role','skills'] },
    Hackathons: { ...hacks, columns: ['name','achievement','date'] },
  }

  const current = collections[tab]

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold">Admin Panel</h1>
        <button onClick={current.reset} className="text-sm px-3 py-2 rounded border border-[rgba(255,255,255,0.08)]">Reset to seed</button>
      </div>
      <p className="text-sm text-gray-400 mt-2">Local-only: edits are saved in your browser storage. Wire to backend to persist.</p>

      <div className="mt-6 flex gap-3">
        {tabs.map(t => (
          <button key={t} onClick={()=>setTab(t)} className={`px-4 py-2 rounded ${tab===t? 'bg-redz text-black' : 'bg-[rgba(255,255,255,0.04)] text-gray-200'}`}>{t}</button>
        ))}
      </div>

      <div className="mt-6 grid md:grid-cols-3 gap-6">
        <EditorForm tab={tab} onAdd={current.addItem} />
        <div className="md:col-span-2 card space-y-3">
          <div className="flex items-center justify-between">
            <div className="font-semibold">{tab} ({current.items.length})</div>
          </div>
          <div className="space-y-2">
            {current.items.map(item => (
              <ItemRow key={item.id} item={item} columns={current.columns} onSave={(next)=>current.updateItem(item.id,next)} onRemove={()=>current.removeItem(item.id)} />
            ))}
            {current.items.length === 0 && <div className="text-sm text-gray-400">No items yet.</div>}
          </div>
        </div>
      </div>
    </div>
  )
}

function EditorForm({ tab, onAdd }){
  const base = tab === 'Projects'
    ? { title:'', tag:'', description:'' }
    : tab === 'Team'
      ? { name:'', role:'', skills:'' }
      : { name:'', achievement:'', date:'', project:'' }

  const [form, setForm] = useState(base)

  const handleSubmit = (e) => {
    e.preventDefault()
    if(!form || Object.values(form).some(v => !String(v).trim())) return
    const cleaned = tab === 'Team' ? { ...form, skills: form.skills.split(',').map(s=>s.trim()).filter(Boolean) } : form
    onAdd(cleaned)
    setForm(base)
  }

  const fields = Object.keys(base)

  return (
    <form onSubmit={handleSubmit} className="card space-y-3">
      <div className="font-semibold">Add {tab.slice(0,-1)}</div>
      {fields.map(f => (
        <div key={f}>
          <label className="text-xs text-gray-400 capitalize">{f}</label>
          <input
            className="w-full mt-1 p-2 rounded bg-[rgba(255,255,255,0.03)]"
            value={form[f]}
            onChange={e=>setForm({...form,[f]:e.target.value})}
            placeholder={f}
          />
        </div>
      ))}
      <button type="submit" className="px-4 py-2 bg-redz text-black rounded">Add</button>
    </form>
  )
}

function ItemRow({ item, columns, onSave, onRemove }){
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(item)

  const save = () => {
    const clean = { ...draft }
    if(Array.isArray(item.skills)){
      clean.skills = typeof draft.skills === 'string' ? draft.skills.split(',').map(s=>s.trim()).filter(Boolean) : draft.skills
    }
    onSave(clean)
    setEditing(false)
  }

  return (
    <div className="border border-[rgba(255,255,255,0.08)] rounded-lg p-3 bg-[rgba(255,255,255,0.02)]">
      <div className="grid md:grid-cols-5 gap-3 text-sm">
        {columns.map(col => (
          <div key={col} className="md:col-span-1">
            <div className="text-[11px] uppercase tracking-wide text-gray-500">{col}</div>
            {editing ? (
              <input
                className="w-full mt-1 p-2 rounded bg-black/40"
                value={Array.isArray(draft[col]) ? draft[col].join(', ') : draft[col] || ''}
                onChange={e=>setDraft({...draft, [col]: e.target.value})}
              />
            ) : (
              <div className="mt-1 text-gray-200 line-clamp-2">{Array.isArray(item[col]) ? item[col].join(', ') : item[col]}</div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-3 flex gap-3">
        {editing ? (
          <>
            <button onClick={save} className="px-3 py-1 bg-redz text-black rounded">Save</button>
            <button onClick={()=>{setEditing(false); setDraft(item)}} className="px-3 py-1 border border-[rgba(255,255,255,0.08)] rounded">Cancel</button>
          </>
        ) : (
          <>
            <button onClick={()=>setEditing(true)} className="px-3 py-1 border border-[rgba(255,255,255,0.08)] rounded">Edit</button>
            <button onClick={onRemove} className="px-3 py-1 text-redz">Delete</button>
          </>
        )}
      </div>
    </div>
  )
}
