import { useNavigate, useLocation } from 'react-router-dom'
import { LoginForm } from '../components/LoginForm'

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()

  const handleSuccess = () => {
    // Redirect to the page they were trying to access, or dashboard
    const from = (location.state as { from?: string })?.from || '/today'
    navigate(from, { replace: true })
  }

  return <LoginForm onSuccess={handleSuccess} />
}
