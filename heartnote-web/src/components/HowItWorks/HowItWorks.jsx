import React from 'react'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import SectionLabel from '../ui/SectionLabel'
import Button from '../ui/Button'
import './HowItWorks.css'

const STEPS = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
        <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
      </svg>
    ),
    title: 'Pick a Template',
    desc: 'Browse 40+ premium designs crafted for every occasion — from birthdays to proposals. Each template sets the perfect tone.',
    color: '#c9a96e',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
      </svg>
    ),
    title: 'Add Your Story',
    desc: 'Write your message, upload photos, pick a song, and let our AI help you find the perfect words when they feel hard.',
    color: '#c9645a',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: 'Publish & Share',
    desc: 'Get a beautiful link and QR code in seconds. Share it privately or make it public — your HeartNote lives forever.',
    color: '#8b7ab5',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      </svg>
    ),
    title: 'Watch Them Feel It',
    desc: 'Your recipient opens a stunning, personalised experience — the kind that gets screenshotted, framed, and remembered.',
    color: '#5a9bc9',
  },
]

export default function HowItWorks() {
  const sectionRef = useScrollAnimation()

  return (
    <section className="hiw section-pad" id="how-it-works" ref={sectionRef}>
      <div className="container">
        <div className="hiw__header reveal">
          <SectionLabel center>How It Works</SectionLabel>
          <h2 className="display-lg hiw__title">
            From idea to<br />
            <em className="gradient-text">goosebumps</em> — in minutes
          </h2>
          <p className="hiw__desc">
            No design skills needed. No complicated tools.
            Just your feelings, made beautiful.
          </p>
        </div>

        <div className="hiw__steps">
          {STEPS.map((step, i) => (
            <div key={i} className={`hiw__step reveal reveal-delay-${i + 1}`}>
              <div className="hiw__step-inner" style={{ '--step-color': step.color }}>
                <div className="hiw__step-num">{String(i + 1).padStart(2, '0')}</div>
                <div className="hiw__step-icon">
                  {step.icon}
                </div>
                <h3 className="hiw__step-title">{step.title}</h3>
                <p className="hiw__step-desc">{step.desc}</p>
              </div>
              {i < STEPS.length - 1 && (
                <div className="hiw__connector">
                  <div className="hiw__connector-line" />
                  <svg className="hiw__connector-arrow" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="hiw__cta reveal">
          <Button variant="primary" size="lg" href="#get-started">
            Start Creating Free
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Button>
          <span className="hiw__cta-note">No credit card required · Free forever plan</span>
        </div>
      </div>
    </section>
  )
}
