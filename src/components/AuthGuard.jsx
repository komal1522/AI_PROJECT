import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { onAuthChange, getCurrentUser } from '../services/authService'
import { isFirebaseEnabled } from '../config/firebase'
import Loading from './ui/Loading'

const AuthGuard = ({ children, requireAuth = false }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    // If Firebase is not enabled, allow access (demo mode)
    if (!isFirebaseEnabled()) {
      setLoading(false)
      return
    }

    const unsubscribe = onAuthChange((currentUser) => {
      setUser(currentUser)
      setLoading(false)

      if (requireAuth && !currentUser) {
        navigate('/')
      }
    })

    return () => unsubscribe()
  }, [requireAuth, navigate])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading size="lg" text="Loading..." />
      </div>
    )
  }

  // If Firebase not enabled, allow access (demo mode)
  if (!isFirebaseEnabled()) {
    return children
  }

  if (requireAuth && !user) {
    return null
  }

  return children
}

export default AuthGuard

