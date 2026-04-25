import React, { useState, useEffect } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import LoginForm from '../components/LoginForm'
import SignupForm from '../components/SignupForm'
import { useAuth } from '../context/AuthContext'
import Loading from '../components/Loading'
import '../styles/auth-page.css'

const AuthPage = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { isAuthenticated, isLoading } = useAuth()
  const [isLogin, setIsLogin] = useState(true)

  // Determine initial mode from route path or query parameter
  useEffect(() => {
    const pathname = location.pathname
    const params = new URLSearchParams(location.search)

    // Check URL path first
    if (pathname.includes('/signup')) {
      setIsLogin(false)
    } else if (pathname.includes('/login')) {
      setIsLogin(true)
    }
    // Then check query parameters
    else if (params.get('mode') === 'signup') {
      setIsLogin(false)
    } else if (params.get('mode') === 'login') {
      setIsLogin(true)
    }
  }, [location])

  if (isLoading) {
    return <Loading fullscreen message="Checking your session..." />
  }

  if (isAuthenticated) return <Navigate to="/dashboard" replace />

  const toggleAuthMode = (mode) => {
    setIsLogin(mode === 'login')
    navigate(mode === 'signup' ? '/signup' : '/login', { replace: true })
  }

  return (
    <div className="auth-page">
      {/* LEFT SECTION - Branding & Visual */}
      <div className="auth-left">
        <div className="auth-left-content">
          <div className="auth-logo">
            <i className="bi bi-shield-lock"></i>
            <h1>NetGuard</h1>
          </div>

          <div className="auth-visual">
            {/* Network nodes animation */}
            <div className="network-container">
              <div className="network-node node-1"></div>
              <div className="network-node node-2"></div>
              <div className="network-node node-3"></div>
              <div className="network-node node-4"></div>
              <svg className="network-lines" viewBox="0 0 300 300">
                <line x1="50" y1="50" x2="250" y2="250" />
                <line x1="250" y1="50" x2="50" y2="250" />
                <line x1="150" y1="50" x2="150" y2="250" />
                <line x1="50" y1="150" x2="250" y2="150" />
              </svg>
            </div>

            <div className="auth-text">
              <h2>Secure Your Network in Real Time</h2>
              <p>
                Monitor network traffic, detect threats instantly, and protect your infrastructure
                with advanced packet capture and threat detection technology.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SECTION - Auth Forms */}
      <div className="auth-right">
        <div className={`auth-form-container ${isLogin ? 'login-mode' : 'signup-mode'}`}>
          {/* Login Form */}
          <div className={`auth-form login-form ${isLogin ? 'active' : ''}`}>
            <LoginForm onToggleMode={toggleAuthMode} />
          </div>

          {/* Signup Form */}
          <div className={`auth-form signup-form ${!isLogin ? 'active' : ''}`}>
            <SignupForm onToggleMode={toggleAuthMode} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuthPage
