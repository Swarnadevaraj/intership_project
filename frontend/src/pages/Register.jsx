import React, { useState } from 'react'
import API from '../api/axios'
import { useNavigate } from 'react-router-dom'

export default function Register(){
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [loading,setLoading]=useState(false)
  const [error,setError]=useState(null)
  const nav = useNavigate()

  const submit = async e => {
    e.preventDefault(); setLoading(true); setError(null)
    try{
      await API.post('/auth/signup',{ name, email, password })
      // after signup, redirect to login
      nav('/login')
    }catch(err){
      setError(err.response?.data?.message || 'Signup failed')
    }finally{setLoading(false)}
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-4">Create account</h2>
        {error && <div className="text-red-600 mb-3 text-center">{error}</div>}
        <form onSubmit={submit} className="space-y-4">
          <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
          <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
          <input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="Password" className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
          <button disabled={loading} className="w-full p-3 bg-green-600 text-white rounded-lg">{loading? 'Loading...':'Sign Up'}</button>
        </form>
        <p className="text-center text-sm mt-4">
          Already have an account? <a onClick={() => nav('/login')} className="text-blue-600 font-medium">Login</a>
        </p>
      </div>
    </div>
  )
}
