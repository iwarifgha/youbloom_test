import { Navigate, Outlet } from 'react-router'
import { useAuthViewModel } from '@/viewmodels/useAuthViewModel'

export default function ProtectedRoute() {
  const { isLoggedIn } = useAuthViewModel()
  return isLoggedIn ? <Outlet /> : <Navigate to="/login" replace />
}