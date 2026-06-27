import React, { useState } from 'react'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import SectionLabel from '../ui/SectionLabel'
import PricingCard from './PricingCard'
import './Pricing.css'

const PLANS = [
  {
    name: 'Starter',
    tagline: 'Begin your story',
    icon: '🌱',
    priceMonthly: 0,
    priceAnnual: 0,
    popular: false,
    cta: 'Start Free',
    features: [
      { text: '1 HeartNote website' },
      { text: 'Up to 10 photos' },
      { text: '3 template designs' },
      { text: 'Custom message' },
      { text: 'Shareable link' },
      { text: 'Music player', disabled: true },
      { text: 'QR code sharing', disabled: true },
      { text: 'AI writing assistant', disabled: true },
    ],
  },
  {
    name: 'Premium',
    tagline: 'Make it unforgettable',
    icon: '💌',
    priceMonthly: 499,
    priceAnnual: 3999,
    popular: true,
    cta: 'Get Premium',
    features: [
      { text: '5 HeartNote websites' },
      { text: 'Up to 50 HD photos' },
      { text: 'All 40+ templates' },
      { text: 'AI writing assistant' },
      { text: 'Premium music player' },
      { text: 'QR code sharing' },
      { text: 'Custom domain', disabled: true },
      { text: 'Password protection' },
    ],
  },
  {
    name: 'Ultimate',
    tagline: 'For those who go all in',
    icon: '👑',
    priceMonthly: 999,
    priceAnnual: 7999,
    popular: false,
    cta: 'Go Ultimate',
    features: [
      { text: 'Unlimited HeartNotes' },
      { text: 'Unlimited photos & videos' },
      { text: 'Exclusive premium templates' },
      { text: 'AI writing assistant' },
      { text: 'Premium music player' },
      { text: 'QR code sharing' },
      { text: 'Custom domain' },
      { text: 'Priority support' },
    ],
  },
]

export default function Pricing() {
  const [annual, setAnnual] = useState(false)
  const sectionRef = useScrollAnimation()

  return (
    <section className="pricing section-pad" id="pricing" ref={sectionRef}>
      <div className="container">
        <div className="pricing__header reveal">
          <SectionLabel center>Simple Pricing</SectionLabel>
          <h2 className="display-lg pricing__title">
            A plan for every<br />
            <em className="gradient-text">kind of love</em>
          </h2>
          <p className="pricing__desc">
            Start free. Upgrade when you want to go deeper.
            No hidden fees, no confusing tiers.
          </p>

          {/* Toggle */}
          <div className="pricing__toggle">
            <span className={!annual ? 'pricing__toggle-label--active' : ''}>Monthly</span>
            <button
              className={`pricing__toggle-btn${annual ? ' pricing__toggle-btn--on' : ''}`}
              onClick={() => setAnnual(a => !a)}
              aria-label="Toggle annual pricing"
            >
              <div className="pricing__toggle-knob" />
            </button>
            <span className={annual ? 'pricing__toggle-label--active' : ''}>
              Annual
              <span className="pricing__toggle-save">Save up to 33%</span>
            </span>
          </div>
        </div>

        <div className="pricing__grid">
          {PLANS.map((plan, i) => (
            <div key={plan.name} className={`reveal reveal-delay-${i + 1}`}>
              <PricingCard plan={plan} annual={annual} />
            </div>
          ))}
        </div>

        <p className="pricing__note reveal">
          All plans include SSL security, 99.9% uptime, and our happiness guarantee.
          Cancel anytime — no questions asked.
        </p>
      </div>
    </section>
  )
}
