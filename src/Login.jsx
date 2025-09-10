import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Login = () => {

   const [email, setEmail] = useState("")
   const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()

    const storedUsers = JSON.parse(localStorage.getItem("users")) || []
    const user = storedUsers.find(
      (u) => u.email === email && u.password === password
    )

    if (!user) {
      alert("Invalid credentials")
      return
    }

    localStorage.setItem("currentUser", JSON.stringify(user))
    navigate("/dashboard")
  }

  return (
    <div>
      <form onSubmit={handleLogin}>
        <div className="heading">
          <p>Log In</p>
        </div>
        <div className="account">
          <input type="email"  name="email"  placeholder="Enter your Email"  value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
           
          <input type="password" name="password" placeholder="Enter your Password"  value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <p>If you don’t have an account? <Link to="/">Register</Link></p>
        </div>
        <button type="submit">Login</button>
      </form>
    </div>
  )
}

export default Login
