import { useState } from 'react'

export default function App() {
  const [isLogin, setIsLogin] = useState(true)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Hook up to API: use frontend/src/api/axios.js and call /auth/login or /auth/signup
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-6">{isLogin ? 'Login' : 'Sign Up'}</h2>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {!isLogin && (
            <input type="text" placeholder="Username" className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          )}

          <input type="email" placeholder="Email" className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />

          <input type="password" placeholder="Password" className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />

          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">{isLogin ? 'Login' : 'Sign Up'}</button>
        </form>

        <p className="text-center text-sm mt-4">
          {isLogin ? "Don't have an account?" : 'Already have an account?'}
          <button type="button" className="text-blue-600 ml-1 font-medium" onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? 'Sign up' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  )
}
