import React, { useState } from 'react'
import API from '../api/axios'
import { useNavigate, Link } from 'react-router-dom'

export default function Login(){
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [loading,setLoading]=useState(false)
  const [error,setError]=useState(null)
  const nav = useNavigate()

  const submit = async e => {
    e.preventDefault(); setLoading(true); setError(null)
    try{
      const res = await API.post('/auth/login',{ email, password })
      localStorage.setItem('token', res.data.token)
      nav('/dashboard')
    }catch(err){
      setError(err.response?.data?.message || 'Login failed')
    }finally{setLoading(false)}
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-4">Login</h2>
        {error && <div className="text-red-600 mb-3 text-center">{error}</div>}
        <form onSubmit={submit} className="space-y-4">
          <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="Password" className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <button disabled={loading} className="w-full p-3 bg-blue-600 text-white rounded-lg">{loading? 'Loading...':'Login'}</button>
        </form>
        <p className="text-center text-sm mt-4">
          Don't have an account? <Link to="/register" className="text-blue-600 font-medium">Sign up</Link>
        </p>
      </div>
    </div>
  )
}
