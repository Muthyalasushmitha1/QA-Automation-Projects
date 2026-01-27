import React from 'react'
import { Navigate } from 'react-router-dom'

export default function Roleroute({ allowedroles = [], children }) {
  const rolepathdashboard = {
    admin: "/admin/dashboard",
    doctor: "/doctor/dashboard",
    nurse: "/nurse/dashboard",
    patient: "/patient/dashboard",
  }

  // Get user details from localStorage
  const raw = localStorage.getItem('user')
  let user = null
  try {
    user = raw ? JSON.parse(raw) : null
  } catch (e) {
    user = null
  }

  // Check if user is logged in
  const token = user?.token
  const role = user?.role?.toLowerCase()
  const isLoggedIn = user?.isLoggedIn

  // If not logged in or no token/role, redirect to login
  if (!isLoggedIn || !role || !token) {
    return <Navigate to="/login" replace />
  }

  // Check if user's role is allowed to access this route
  const allowed = allowedroles.map(r => r.toLowerCase())
  if (!allowed.includes(role)) {
    return <Navigate to={rolepathdashboard[role] || "/login"} replace />
  }

  return children
}
