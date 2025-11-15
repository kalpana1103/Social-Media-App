import axios from 'axios'
import React, { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaEye, FaEyeSlash } from "react-icons/fa";


const Register = () => {
  const usernameref = useRef()
  const emailref = useRef()
  const passwordref = useRef()
  const [error, setError] = useState({})
  const [passtype, setPasstype] = useState("password")
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      const username = usernameref.current.value.trim()
      const email = emailref.current.value.trim()
      const password = passwordref.current.value.trim()

      // Basic validation
      if (!username && !email && !password) {
        return setError({
          username: 'Username is required',
          email: 'Email is required',
          password: 'Password is required'
        })
      } else if (!username) {
        return setError({ username: 'Username is required' })
      } else if (!email) {
        return setError({ email: 'Email is required' })
      } else if (!password) {
        return setError({ password: 'Password is required' })
      } else if (!email.includes('@')) {
        return setError({ email: 'Invalid email format' })
      } else if (email.length < 9) {
        return setError({ email: 'Email must be at least 9 characters' })
      } else if (password.length < 6) {
        return setError({ password: 'Password must be at least 6 characters' })
      } else if (
        !password.match(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{6,}$/)
      ) {
        return setError({
          password:
            'Password must contain at least one uppercase, one lowercase letter, and one number'
        })
      }

      // If all validations pass
      const user = { username, email, password }
      await axios.post('http://localhost:2025/api/users/register', user)
      alert('Registration Successful')

      // Reset
      usernameref.current.value = ''
      emailref.current.value = ''
      passwordref.current.value = ''

      navigate('/login')
    } catch (err) {
      console.error(err)
      setError({ general: 'Registration failed. Try again later.' })
    }
  }

  function Eye() {
    setPasstype(passtype === 'password' ? 'text' : 'password')
  }

  return (
    <div className="relative w-full h-screen">
      <img
        className="absolute inset-0 w-full h-full object-cover"
        src="https://wallpaperaccess.com/full/47578.jpg"
        style={{ position: 'static' }}
        alt="random"
      />

      <form
        className="absolute inset-0 flex justify-center items-center bg-rose-100 p-1 mb-2 rounded-lg shadow-md m-auto h-100 w-100 g-5"
        onSubmit={handleSubmit}
      >
        <div>
          <h1 className="text-2xl font-bold mb-4">Register Form</h1>

          <label className="text-xl font-semibold" htmlFor="username">
            Username:
          </label>
          <input
            className="border py-1 mt-2 block w-full"
            type="text"
            placeholder="Username"
            ref={usernameref}
          />
          <p className="text-red-500 text-sm">{error.username}</p>

          <label className="text-xl font-semibold mt-4 block" htmlFor="email">
            Email:
          </label>
          <input
            className="border py-1 block w-full"
            type="email"
            placeholder="Email"
            ref={emailref}
          />
          <p className="text-red-500 text-sm">{error.email}</p>
<label className="text-xl font-semibold mt-4 block" htmlFor="password">
  Password:
</label>

<div className="relative w-full">
  <input
    className="border py-1 pl-2 pr-10 w-full"
    type={passtype}
    placeholder="Password"
    ref={passwordref}
  />

  {/* Toggle Eye Icon */}
  <span
    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-xl text-gray-600"
    onClick={Eye}
  >
    {passtype === "password" ? <FaEyeSlash /> : <FaEye />}
  </span>
</div>

<p className="text-red-500 text-sm">{error.password}</p>

        
          <button
            className="bg-sky-500 text-white px-4 py-2 mt-6 rounded hover:bg-blue-600 w-full"
            type="submit"
          >
            Sign Up
          </button>

         
        </div>
      </form>
    </div>
  )
}

export default Register
