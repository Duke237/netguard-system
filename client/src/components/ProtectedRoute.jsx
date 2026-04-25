import { Navigate } from 'react-router-dom'

export default function ProtectedRoute({ children }) {
  // Dashboard access depends ONLY on localStorage auth state
  const hasLocalSession = !!localStorage.getItem('currentUser')

  if (!hasLocalSession) {
    return <Navigate to="/login" replace />
  }

  return children
}
