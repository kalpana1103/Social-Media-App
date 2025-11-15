import React, { useRef, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const emailRef = useRef()
  const passwordRef = useRef()
  const [error, setError] = useState({})
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setMessage('')
    setError({})

    const email = emailRef.current.value.trim()
    const password = passwordRef.current.value.trim()

    // Validation
    if (!email || !password) {
      return setError({
        email: !email ? 'Email is required' : '',
        password: !password ? 'Password is required' : '',
      })
    }

    try {
      setLoading(true)
      const user = { email, password }

      await axios.post('http://localhost:2025/api/users/login', user)
      setMessage(' Login Successful!')
      emailRef.current.value = ''
      passwordRef.current.value = ''
      setTimeout(() => navigate('/home'), 1000)
    } catch (err) {
      console.error(err)
      setMessage(' Invalid email or password. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col md:flex-row items-center justify-center min-h-screen bg-gray-50">
      {/* Left side image */}
      <img
        className="w-full h-screen object-cover rounded-l-lg hidden md:block"
        src="https://images.pexels.com/photos/4226122/pexels-photo-4226122.jpeg"
        alt="login background"
      />

      {/* Login form */}
      <div className="bg-white p-10 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Login
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-gray-700 font-semibold mb-1">
              Email:
            </label>
            <input
              type="email"
              ref={emailRef}
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
            />
            {error.email && (
              <p className="text-red-500 text-sm mt-1">{error.email}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-700 font-semibold mb-1">
              Password:
            </label>
            <input
              type="password"
              ref={passwordRef}
              placeholder="Enter your password"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
            />
            {error.password && (
              <p className="text-red-500 text-sm mt-1">{error.password}</p>
            )}
          </div>

          {/* Message */}
          {message && (
            <p
              className={`text-sm font-medium mt-2 ${
                message.includes('')
                  ? 'text-green-600'
                  : 'text-red-500'
              }`}
            >
              {message}
            </p>
          )}

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700 transition ${
              loading ? 'opacity-70 cursor-not-allowed' : ''
            }`}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login
