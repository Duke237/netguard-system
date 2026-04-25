import React from 'react'
import { Link } from 'react-router-dom'

const LandingNavbar = () => {
  const handleScroll = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <i className="bi bi-shield-lock"></i>
          <span>NetGuard</span>
        </Link>

        <ul className="navbar-nav">
          <li>
            <button
              onClick={() => handleScroll('home')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
            >
              Home
            </button>
          </li>
          <li>
            <button
              onClick={() => handleScroll('features')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
            >
              Features
            </button>
          </li>
          <li>
            <button
              onClick={() => handleScroll('pricing')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
            >
              Pricing
            </button>
          </li>
          <li>
            <button
              onClick={() => handleScroll('process')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
            >
              Processes
            </button>
          </li>
          <li>
            <button
              onClick={() => handleScroll('contact')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
            >
              Contact Us
            </button>
          </li>
        </ul>

        <div className="navbar-buttons">
          <Link to="/login" className="btn btn-secondary">
            Login
          </Link>
          <Link to="/signup" className="btn btn-primary">
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default LandingNavbar
