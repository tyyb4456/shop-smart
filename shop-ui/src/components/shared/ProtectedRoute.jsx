// src/components/shared/ProtectedRoute.jsx
import { Navigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'

export function ProtectedRoute({ children }) {
  const location = useLocation()
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated())

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }
  return children
}

export function OwnerRoute({ children }) {
  const isOwner = useAuthStore((s) => s.isOwner())
  if (!isOwner) {
    return <Navigate to="/dashboard" replace />
  }
  return children
}

export function GuestRoute({ children }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated())
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }
  return children
}
