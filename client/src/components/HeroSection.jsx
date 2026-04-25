import React from 'react'
import { Link } from 'react-router-dom'

const HeroSection = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1>Real-Time Network Monitoring & Threat Detection System</h1>
        <p>
          Monitor network traffic, detect anomalies, and secure your infrastructure in real time.
          Advanced packet capture and threat detection powered by intelligent analysis.
        </p>

        <div className="hero-buttons">
          <Link to="/signup" className="btn btn-primary">
            Get Started
          </Link>
          <Link to="/login" className="btn btn-secondary">
            Login
          </Link>
        </div>

        <div className="hero-stats">
          <div className="stat-item">
            <div className="stat-value">10,000+</div>
            <div className="stat-label">Active Users</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">99.9%</div>
            <div className="stat-label">System Uptime</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">1B+</div>
            <div className="stat-label">Packets Monitored</div>
          </div>
        </div>
      </div>

      <div className="hero-image">
        <img
          className="hero-image-img"
          src="/images/netguard-hero.png"
          alt="NetGuard dashboard preview"
          loading="lazy"
        />
      </div>
    </section>
  )
}

export default HeroSection
