import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const LoginForm = ({ onToggleMode }) => {
  const navigate = useNavigate()
  const { login, isAuthenticated } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const [generalError, setGeneralError] = useState('')

  useEffect(() => {
    const storedEmail = localStorage.getItem('remember_email')
    if (storedEmail) {
      setEmail(storedEmail)
      setRememberMe(true)
    }
  }, [])

  // Email validation regex
  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
  }

  // Validate form
  const validateForm = () => {
    const newErrors = {}
    setGeneralError('')

    if (!email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!validateEmail(email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!password) {
      newErrors.password = 'Password is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }


  const redirectToDashboard = () => {
    // Use direct navigation to avoid any routing blocks/delays.
    navigate('/dashboard', { replace: true })
    window.location.replace('/dashboard')
  }

  // Handle form submission (simplified)
  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validateForm()) return
    setIsLoading(true)
    setGeneralError('')
    try {
      const result = login(email, password)
      if (!result?.success) {
        setGeneralError(result?.error || 'Invalid email or password')
        return
      }
      if (rememberMe) localStorage.setItem('remember_email', email.trim())
      redirectToDashboard()
    } catch (error) {
      setGeneralError(error.message || 'Login failed. Please try again.')
      console.error('Login error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  // Auto-redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated || localStorage.getItem('currentUser')) {
      redirectToDashboard()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="form-content">
      <div className="form-header">
        <h2>Welcome Back</h2>
        <p>Login to continue to your dashboard</p>
      </div>

      {/* Social Login Buttons */}
      <div className="social-login">
        <button className="social-btn google-btn" type="button" disabled={isLoading}>
          <i className="bi bi-google"></i>
          <span>Google</span>
        </button>
        <button className="social-btn facebook-btn" type="button" disabled={isLoading}>
          <i className="bi bi-facebook"></i>
          <span>Facebook</span>
        </button>
      </div>

      {/* Divider */}
      <div className="form-divider">
        <span>or</span>
      </div>

      {/* Error Message */}
      {generalError && <div className="form-error-banner">{generalError}</div>}

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="auth-form-fields">
        {/* Email Field */}
        <div className="form-group">
          <label htmlFor="email" className="form-label">
            Email Address
          </label>
          <div className="form-input-wrapper">
            <i className="bi bi-envelope"></i>
            <input
              type="email"
              id="email"
              className={`form-input ${errors.email ? 'error' : ''}`}
              placeholder="mifirijunior@gmail.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (errors.email) setErrors({ ...errors, email: '' })
              }}
              disabled={isLoading}
            />
          </div>
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        {/* Password Field */}
        <div className="form-group">
          <label htmlFor="password" className="form-label">
            Password
          </label>
          <div className="form-input-wrapper">
            <i className="bi bi-lock"></i>
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              className={`form-input ${errors.password ? 'error' : ''}`}
              placeholder="••••••••"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                if (errors.password) setErrors({ ...errors, password: '' })
              }}
              disabled={isLoading}
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              disabled={isLoading}
              title={showPassword ? 'Hide password' : 'Show password'}
            >
              <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
            </button>
          </div>
          {errors.password && <span className="error-text">{errors.password}</span>}
        </div>

        {/* Remember & Forgot */}
        <div className="form-options">
          <label className="checkbox-label">
            <input
              type="checkbox"
              className="checkbox-input"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              disabled={isLoading}
            />
            <span>Remember me</span>
          </label>
          <a href="#forgot-password" className="forgot-link">
            Forgot Password?
          </a>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="form-submit"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <i className="bi bi-hourglass-split"></i> Logging in...
            </>
          ) : (
            'Login'
          )}
        </button>
      </form>

      {/* Footer Text */}
      <div className="form-footer">
        <p>
          Don't have an account?{' '}
          <button
            type="button"
            className="toggle-btn"
            onClick={() => onToggleMode('signup')}
            disabled={isLoading}
          >
            Sign up
          </button>
        </p>
      </div>
    </div>
  )
}

export default LoginForm
