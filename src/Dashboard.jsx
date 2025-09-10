import React, { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

const Dashboard = () => {
  const [currentUser, setCurrentUser] = useState(null)   // logged in user
  const [users, setUsers] = useState([])                 // all registered users
  const navigate = useNavigate()

  useEffect(() => {
    // 1. Check if a user is logged in
    const storedUser = JSON.parse(localStorage.getItem("currentUser"))
    if (!storedUser) {
      navigate("/login") // if not logged in → go back to login
      return
    }
    setCurrentUser(storedUser)

    // 2. Load all registered users from localStorage
    const storedUsers = JSON.parse(localStorage.getItem("users")) || []
    setUsers(storedUsers)
  }, [navigate])

  // logout function (for whole app)
  const handleLogout = () => {
    localStorage.removeItem("currentUser")
    navigate("/")
  }

  // delete user
  const handleDelete = (email) => {
    const updatedUsers = users.filter((u) => u.email !== email)
    setUsers(updatedUsers)
    localStorage.setItem("users", JSON.stringify(updatedUsers))

    // if deleted user is current user → logout
    if (currentUser.email === email) {
      handleLogout()
    }
  }

  // update user (basic example)
  const handleUpdate = (email) => {
    const newName = prompt("Enter new name:")
    if (!newName) return

    const updatedUsers = users.map((u) =>
      u.email === email ? { ...u, name: newName } : u
    )
    setUsers(updatedUsers)
    localStorage.setItem("users", JSON.stringify(updatedUsers))

    // if current user updated → refresh state
    if (currentUser.email === email) {
      const updatedUser = updatedUsers.find((u) => u.email === email)
      setCurrentUser(updatedUser)
      localStorage.setItem("currentUser", JSON.stringify(updatedUser))
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Welcome, {currentUser?.name} 👋</h2>
      <p>Email: {currentUser?.email}</p>
      <p>Address: {currentUser?.address}</p>

      <button onClick={handleLogout}>Logout</button>

      <h3 style={{ marginTop: "20px" }}>All Registered Users</h3>
      <table border="1" cellPadding="10" cellSpacing="0">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
  {users.map((u, index) => (
    <tr key={index}>
      <td data-label="#"> {index + 1} </td>
      <td data-label="Name"> {u.name} </td>
      <td data-label="Email"> {u.email} </td>
      <td data-label="Address"> {u.address} </td>
      <td data-label="Actions">
        <button onClick={() => handleUpdate(u.email)}>Update</button>
        <button onClick={() => handleDelete(u.email)}>Delete</button>
        <button onClick={handleLogout}>Logout</button>
      </td>
    </tr>
  ))}
</tbody>

      </table>
    </div>
  )
}

export default Dashboard
