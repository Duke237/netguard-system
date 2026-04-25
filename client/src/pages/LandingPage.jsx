import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import LandingNavbar from '../components/LandingNavbar'
import HeroSection from '../components/HeroSection'
import FeaturesSection from '../components/FeaturesSection'
import PricingSection from '../components/PricingSection'
import ProcessSection from '../components/ProcessSection'
import ContactSection from '../components/ContactSection'
import Footer from '../components/Footer'
import { useAuth } from '../context/AuthContext'
import Loading from '../components/Loading'
import '../styles/landing.css'

const LandingPage = () => {
  const navigate = useNavigate()
  const { isAuthenticated, isLoading } = useAuth()

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      navigate('/dashboard', { replace: true })
    }
  }, [isAuthenticated, isLoading, navigate])

  if (isLoading) {
    return <Loading fullscreen message="Loading..." />
  }

  if (isAuthenticated) {
    return <Loading fullscreen message="Redirecting to dashboard..." />
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <LandingNavbar />
      <main style={{ flex: 1 }}>
        <HeroSection />
        <FeaturesSection />
        <PricingSection />
        <ProcessSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export default LandingPage
