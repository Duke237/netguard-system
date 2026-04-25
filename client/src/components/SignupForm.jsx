import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const SignupForm = ({ onToggleMode }) => {
  const navigate = useNavigate()
  const { signup, isAuthenticated } = useAuth()
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    contactNumber: '',
    password: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const [generalError, setGeneralError] = useState('')

  // Email validation regex
  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
  }

  // STRICT contact validation: accept ONLY exactly 9 digits (0-9)
  const validateContactNumber = (value) => /^\d{9}$/.test(String(value || ''))

  const getContactError = (value) => {
    const raw = String(value || '')
    if (!raw) return 'Contact number is required'
    if (!/^\d+$/.test(raw)) return 'Contact must contain digits only (0-9)'
    if (raw.length !== 9) return 'Contact must be exactly 9 digits'
    return ''
  }

  // Validate form for submit
  const validateForm = () => {
    const newErrors = {}
    setGeneralError('')

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required'
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required'
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }
    const contactError = getContactError(formData.contactNumber)
    if (contactError) newErrors.contactNumber = contactError
    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle input change
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Strict contact validation feedback (no auto-correction)
    if (name === 'contactNumber') {
      const message = value ? getContactError(value) : ''
      setErrors((prev) => ({ ...prev, contactNumber: message }))
      return
    }

    // Clear error for this field
    setErrors((prev) => (prev[name] ? { ...prev, [name]: '' } : prev))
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
      const result = signup(formData.email, formData.password, {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        contact: formData.contactNumber
      })

      if (!result?.success) {
        setGeneralError(result?.error || 'Signup failed. Please try again.')
        return
      }

      redirectToDashboard()
    } catch (error) {
      setGeneralError(error.message || 'Signup failed. Please try again.')
      console.error('Signup error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  // Auto-redirect if already authenticated
  React.useEffect(() => {
    if (isAuthenticated || localStorage.getItem('currentUser')) {
      redirectToDashboard()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // (Removed duplicate isFormValid)

  const isContactValid = validateContactNumber(formData.contactNumber)

  return (
    <div className="form-content">
      <div className="form-header">
        <h2>Register</h2>
        <p>Sign up to start monitoring your network</p>
      </div>

      {/* Error Message */}
      {generalError && <div className="form-error-banner">{generalError}</div>}

      {/* Signup Form */}
      <form onSubmit={handleSubmit} className="auth-form-fields">
        {/* Name Fields Row */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="firstName" className="form-label">
              First Name
            </label>
            <div className="form-input-wrapper">
              <i className="bi bi-person"></i>
              <input
                type="text"
                id="firstName"
                name="firstName"
                className={`form-input ${errors.firstName ? 'error' : ''}`}
                placeholder="Mifiri"
                value={formData.firstName}
                onChange={handleInputChange}
                disabled={isLoading}
              />
            </div>
            {errors.firstName && <span className="error-text">{errors.firstName}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="lastName" className="form-label">
              Last Name
            </label>
            <div className="form-input-wrapper">
              <i className="bi bi-person"></i>
              <input
                type="text"
                id="lastName"
                name="lastName"
                className={`form-input ${errors.lastName ? 'error' : ''}`}
                placeholder="Junior"
                value={formData.lastName}
                onChange={handleInputChange}
                disabled={isLoading}
              />
            </div>
            {errors.lastName && <span className="error-text">{errors.lastName}</span>}
          </div>
        </div>

        {/* Email Field */}
        <div className="form-group">
          <label htmlFor="signup-email" className="form-label">
            Email Address
          </label>
          <div className="form-input-wrapper">
            <i className="bi bi-envelope"></i>
            <input
              type="email"
              id="signup-email"
              name="email"
              className={`form-input ${errors.email ? 'error' : ''}`}
              placeholder="mifirijunior@gmail.com"
              value={formData.email}
              onChange={handleInputChange}
              disabled={isLoading}
            />
          </div>
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        {/* Contact Number Field */}
        <div className="form-group">
          <label htmlFor="contactNumber" className="form-label">
            Contact Number
          </label>
          <div className="form-input-wrapper">
            <i className="bi bi-telephone"></i>
            <input
              type="text"
              id="contactNumber"
              name="contactNumber"
              className={`form-input ${errors.contactNumber ? 'error' : ''}`}
              placeholder="675867645"
              value={formData.contactNumber}
              onChange={handleInputChange}
              inputMode="numeric"
              aria-invalid={!!errors.contactNumber || (!isContactValid && !!formData.contactNumber)}
              disabled={isLoading}
            />
          </div>
          {errors.contactNumber && <span className="error-text">{errors.contactNumber}</span>}
        </div>

        {/* Password Field */}
        <div className="form-group">
          <label htmlFor="signup-password" className="form-label">
            Password
          </label>
          <div className="form-input-wrapper">
            <i className="bi bi-lock"></i>
            <input
              type={showPassword ? 'text' : 'password'}
              id="signup-password"
              name="password"
              className={`form-input ${errors.password ? 'error' : ''}`}
              placeholder="••••••••"
              value={formData.password}
              onChange={handleInputChange}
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
          <div className="password-hints">
            <small>
              ✓ At least 6 characters {formData.password.length >= 6 && <i className="bi bi-check-circle-fill"></i>}
            </small>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="form-submit"
          disabled={isLoading || !isContactValid}
        >
          {isLoading ? (
            <>
              <i className="bi bi-hourglass-split"></i> Registering...
            </>
          ) : (
            'Register'
          )}
        </button>
      </form>

      {/* Footer Text */}
      <div className="form-footer">
        <p>
          Already have an account?{' '}
          <button
            type="button"
            className="toggle-btn"
            onClick={() => onToggleMode('login')}
            disabled={isLoading}
          >
            Login
          </button>
        </p>
      </div>
    </div>
  )
}

export default SignupForm
