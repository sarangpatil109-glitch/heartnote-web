import React from 'react'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import SectionLabel from '../ui/SectionLabel'
import './Features.css'

const FEATURES = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 2a10 10 0 1 0 10 10H12V2z"/><path d="M12 2a10 10 0 0 1 10 10H12V2z" opacity="0.4"/>
        <path d="M12 12l6.5-6.5M12 12V2"/>
      </svg>
    ),
    title: 'AI-Powered Writing',
    desc: 'Our AI helps you find the words when emotions are hard to express. Describe what you feel — it writes what they need to hear.',
    accent: '#c9a96e',
    highlight: true,
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
      </svg>
    ),
    title: 'Live in Seconds',
    desc: 'No waiting, no technical setup. Publish your HeartNote and your link is ready to share the moment you hit Create.',
    accent: '#c9645a',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
        <polyline points="21 15 16 10 5 21"/>
      </svg>
    ),
    title: 'HD Photo Gallery',
    desc: 'Upload up to 50 photos in full resolution. They display in a cinematic gallery that feels like a private exhibition.',
    accent: '#8b7ab5',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>
      </svg>
    ),
    title: 'Premium Music Player',
    desc: 'Add any song from YouTube or Spotify. It plays automatically when they open your page — your song, their moment.',
    accent: '#5a9bc9',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
        <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
      </svg>
    ),
    title: 'QR Code Sharing',
    desc: 'Every HeartNote gets a scannable QR code. Print it, frame it, put it on a cake — they scan, they cry.',
    accent: '#c9a96e',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="3" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Mobile-First Design',
    desc: 'Every template is perfected for mobile. Because the moment they receive your link, they\'re opening it on their phone.',
    accent: '#c9645a',
  },
]

export default function Features() {
  const sectionRef = useScrollAnimation()

  return (
    <section className="features section-pad" id="features" ref={sectionRef}>
      <div className="container">
        <div className="features__header reveal">
          <SectionLabel center>What Makes Us Different</SectionLabel>
          <h2 className="display-lg features__title">
            Everything your<br />
            <em className="gradient-text">moment deserves</em>
          </h2>
          <p className="features__desc">
            Every feature in HeartNote exists for one reason: to make the person
            receiving your HeartNote feel what you want them to feel.
          </p>
        </div>

        <div className="features__grid">
          {FEATURES.map((feature, i) => (
            <div
              key={i}
              className={`feature-card glass reveal reveal-delay-${(i % 3) + 1}${feature.highlight ? ' feature-card--highlight' : ''}`}
              style={{ '--feat-color': feature.accent }}
            >
              <div className="feature-card__icon">
                {feature.icon}
              </div>
              <h3 className="feature-card__title">{feature.title}</h3>
              <p className="feature-card__desc">{feature.desc}</p>
              {feature.highlight && (
                <span className="feature-card__badge">Most Popular</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
