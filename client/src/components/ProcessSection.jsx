import React from 'react'

const ProcessSection = () => {
  const steps = [
    {
      number: 1,
      title: 'Capture Network Traffic',
      description:
        'Our system continuously captures network packets from your infrastructure using advanced tshark integration.'
    },
    {
      number: 2,
      title: 'Analyze Packets',
      description:
        'Each packet is analyzed for protocols, headers, and payload patterns using deep packet inspection technology.'
    },
    {
      number: 3,
      title: 'Detect Threats',
      description:
        'Our threat detection engine classifies traffic as normal, suspicious, or dangerous based on intelligent algorithms.'
    },
    {
      number: 4,
      title: 'Generate Alerts',
      description:
        'Instant alerts are generated for detected threats with detailed context for immediate investigation.'
    }
  ]

  return (
    <section id="process" className="section process">
      <h2 className="section-title">How It Works</h2>
      <p className="section-subtitle">
        A simple 4-step process to secure your network
      </p>

      <div className="process-grid">
        {steps.map((step, idx) => (
          <div key={idx} className="process-step">
            <div className="step-number">{step.number}</div>
            <h3 className="step-title">{step.title}</h3>
            <p className="step-description">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ProcessSection
