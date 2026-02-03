import React, { useEffect, useState } from 'react'
import API from '../api/axios'

export default function Profile(){
  const [user,setUser]=useState(null)
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [loading,setLoading]=useState(false)
  const [msg,setMsg]=useState(null)

  useEffect(()=>{
    API.get('/me').then(r=>{ setUser(r.data.user); setName(r.data.user.name); setEmail(r.data.user.email) }).catch(()=>{})
  },[])

  const submit = async e => {
    e.preventDefault(); setLoading(true); setMsg(null)
    try{
      const res = await API.put('/me',{ name, email })
      setUser(res.data.user); setMsg('Updated')
    }catch(err){ setMsg(err.response?.data?.message || 'Update failed') }
    finally{ setLoading(false) }
  }

  if (!user) return <div className="p-6">Loading...</div>

  return (
    <div className="p-6 max-w-md">
      <h2 className="text-2xl mb-4">Profile</h2>
      {msg && <div className="mb-2">{msg}</div>}
      <form onSubmit={submit}>
        <input value={name} onChange={e=>setName(e.target.value)} className="w-full p-2 border mb-2" />
        <input value={email} onChange={e=>setEmail(e.target.value)} className="w-full p-2 border mb-2" />
        <button disabled={loading} className="p-2 bg-blue-600 text-white">Save</button>
      </form>
    </div>
  )
}
