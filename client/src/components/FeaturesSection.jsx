import React from 'react'

const FeaturesSection = () => {
  const features = [
    {
      icon: 'bi-wifi',
      title: 'Real-Time Packet Capture',
      description:
        'Capture network packets in real time using advanced tshark integration for comprehensive traffic analysis.'
    },
    {
      icon: 'bi-shield-exclamation',
      title: 'Threat Detection Engine',
      description:
        'Intelligent threat detection engine that classifies traffic as normal, suspicious, or dangerous with precision.'
    },
    {
      icon: 'bi-diagram-3',
      title: 'Protocol Analysis',
      description:
        'Deep packet inspection and protocol analysis supporting HTTP, DNS, TCP, UDP, ICMP, and IP protocols.'
    },
    {
      icon: 'bi-graph-up',
      title: 'Live Traffic Monitoring',
      description:
        'Real-time Dashboard with live traffic visualization, packet flow statistics, and network performance metrics.'
    },
    {
      icon: 'bi-bell',
      title: 'Alert System',
      description:
        'Instant notifications for detected threats with detailed context and recommended remediation actions.'
    }
  ]

  return (
    <section id="features" className="section">
      <h2 className="section-title">Powerful Features</h2>
      <p className="section-subtitle">
        Everything you need to monitor and secure your network infrastructure
      </p>

      <div className="features-grid">
        {features.map((feature, idx) => (
          <div key={idx} className="feature-card">
            <div className="feature-icon">
              <i className={`bi ${feature.icon}`}></i>
            </div>
            <h3 className="feature-title">{feature.title}</h3>
            <p className="feature-description">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default FeaturesSection
