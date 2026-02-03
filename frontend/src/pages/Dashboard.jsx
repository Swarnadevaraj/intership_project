import React from 'react'
import { Link } from 'react-router-dom'

export default function Dashboard(){
  return (
    <div className="p-6">
      <h2 className="text-2xl mb-4">Dashboard</h2>
      <div className="mb-4">
        <Link to="/tasks" className="mr-4 text-blue-600">Tasks</Link>
        <Link to="/profile" className="text-blue-600">Profile</Link>
      </div>
      <p>Welcome to your dashboard.</p>
    </div>
  )
}
