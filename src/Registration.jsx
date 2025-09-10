import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import img from "./Images/img3.jpg"

const Registration = () => {
  const [ data, setdata]= useState({name:"", email:"", address:"",password:""})
  
  const navigate = useNavigate()

  const handleRegister = (e) => {
    e.preventDefault()



    if (!data.name || !data.email ||!data.address || !data.password) {
      alert("All fields are required")
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(data.email)) {
      alert("Invalid email format")
      return
    }

    const storedUsers = JSON.parse(localStorage.getItem("users")) || []
    const userExists = storedUsers.find((u) => u.email === data.email)

    if (userExists) {
      alert("Email already registered")
      return
    }

   
    storedUsers.push(data)
    localStorage.setItem("users", JSON.stringify(storedUsers))

    alert("Registration successful! Please login.")
    navigate("/login")
  }

  function handleInput(name,value){
      setdata({
        ...data,
        [name]:value
        
      })
      
  }
  // console.log(data);
  return (
    <div>
      <form onSubmit={handleRegister}>
        <div className="heading">
          <p>Registration</p>
        </div>
        <div className="account">
          <input  type="text"  name="name" placeholder="Enter your Name" value={data.name}
            onChange={(e) => handleInput("name",e.target.value )}
          />
          <input type="email"  name="email"  placeholder="Enter your Email"  value={data.email}
            onChange={(e) => handleInput("email",e.target.value)}
          />
            <input type="text"  name="address"  placeholder="Enter your Address"  value={data.address}
            onChange={(e) => handleInput("address",e.target.value)}
          />
         <input type="password" name="password"  placeholder="Enter your Password" value={data.password}
            onChange={(e) => handleInput("password",e.target.value)}
          />
          <p>Already have an account? <Link to="/login">Login</Link></p>
        </div>
        <button type="submit">Register here</button>
      </form>

      
        <img src={img} alt="Registration" />
     
    </div>
  )
}

export default Registration
