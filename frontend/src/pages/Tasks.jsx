import React, { useEffect, useState } from 'react'
import API from '../api/axios'

export default function Tasks(){
  const [tasks,setTasks]=useState([])
  const [title,setTitle]=useState('')
  const [q,setQ]=useState('')

  const load = async () => {
    const res = await API.get('/tasks',{ params: { q } })
    setTasks(res.data.tasks)
  }

  useEffect(()=>{ load() },[])

  const create = async e => {
    e.preventDefault();
    await API.post('/tasks',{ title }); setTitle(''); load();
  }

  const remove = async id => { await API.delete('/tasks/'+id); load(); }

  return (
    <div className="p-6">
      <h2 className="text-2xl mb-4">Tasks</h2>
      <form onSubmit={create} className="mb-4">
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="New task" className="p-2 border mr-2" />
        <button className="p-2 bg-green-600 text-white">Add</button>
      </form>
      <div className="mb-4">
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search" className="p-2 border" />
        <button onClick={load} className="ml-2 p-2 bg-blue-600 text-white">Search</button>
      </div>
      <div>
        {tasks.map(t=> (
          <div key={t._id} className="border p-2 mb-2">
            <div className="flex justify-between">
              <div>
                <strong>{t.title}</strong>
                <div className="text-sm">{t.description}</div>
              </div>
              <div>
                <button onClick={()=>remove(t._id)} className="text-red-600">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
