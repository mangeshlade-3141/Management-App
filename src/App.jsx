import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Registration from './Registration'
import Login from './Login'
import Dashboard from './Dashboard'
import './index.css'


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Registration />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
