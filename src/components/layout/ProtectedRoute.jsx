import { Navigate, Outlet } from 'react-router-dom'
import useAuth from '../../hooks/useAuth.js'
import Spinner from '../ui/Spinner.jsx'

function ProtectedRoute() {
  const { session, loading } = useAuth()
  if (loading) {
    return <main className="flex min-h-screen items-center justify-center"><Spinner /></main>
  }
  if (!session) return <Navigate to="/" replace />
  return <Outlet />
}

export default ProtectedRoute
