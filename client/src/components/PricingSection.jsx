import React from 'react'
import { Link } from 'react-router-dom'

const PricingSection = () => {
  const plans = [
    {
      name: 'Basic',
      price: '$29',
      period: '/month',
      features: [
        'Up to 100k packets/day',
        '7-day data retention',
        'Basic threat detection',
        'Email support',
        '1 user account',
        'Standard alerts'
      ]
    },
    {
      name: 'Pro',
      price: '$99',
      period: '/month',
      features: [
        'Up to 10M packets/day',
        '30-day data retention',
        'Advanced threat detection',
        'Priority support',
        '5 user accounts',
        'Custom alerts',
        'API access',
        'Real-time dashboard'
      ],
      featured: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'Contact sales',
      features: [
        'Unlimited packets/day',
        '90-day data retention',
        'ML-powered threat detection',
        '24/7 dedicated support',
        'Unlimited user accounts',
        'Advanced customization',
        'On-premise option',
        'SLA guarantee'
      ]
    }
  ]

  return (
    <section id="pricing" className="section">
      <h2 className="section-title">Simple, Transparent Pricing</h2>
      <p className="section-subtitle">
        Choose the plan that fits your infrastructure needs
      </p>

      <div className="pricing-grid">
        {plans.map((plan, idx) => (
          <div
            key={idx}
            className={`pricing-card ${plan.featured ? 'featured' : ''}`}
          >
            <h3 className="pricing-name">{plan.name}</h3>
            <div className="pricing-price">{plan.price}</div>
            <div className="pricing-period">{plan.period}</div>

            <ul className="pricing-features">
              {plan.features.map((feature, i) => (
                <li key={i}>
                  <i className="bi bi-check-circle-fill"></i>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <Link to="/signup" className="btn btn-primary pricing-cta">
              Get Started
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}

export default PricingSection
