import React, { useEffect, useRef } from 'react'
import Button from '../ui/Button'
import './Hero.css'

const FLOATING_CARDS = [
  { label: 'Birthday', emoji: '🎂', color: '#c9a96e', rotation: -8, x: -52, y: -20, delay: 0 },
  { label: 'Anniversary', emoji: '💍', color: '#c9645a', rotation: 6, x: 48, y: -30, delay: 0.3 },
  { label: 'Proposal', emoji: '💌', color: '#8b7ab5', rotation: -4, x: -60, y: 40, delay: 0.6 },
  { label: 'Wedding', emoji: '🌸', color: '#c9a96e', rotation: 8, x: 55, y: 35, delay: 0.9 },
  { label: 'Thank You', emoji: '🌹', color: '#5a9bc9', rotation: -6, x: -40, y: 70, delay: 1.2 },
  { label: 'Festival', emoji: '✨', color: '#c9645a', rotation: 5, x: 42, y: 68, delay: 1.5 },
]

function FloatingCard({ label, emoji, color, rotation, x, y, delay }) {
  return (
    <div
      className="hero__floating-card"
      style={{
        '--card-color': color,
        '--x': `${x}%`,
        '--y': `${y}%`,
        '--rot': `${rotation}deg`,
        '--delay': `${delay}s`,
      }}
    >
      <span className="hero__floating-card-emoji">{emoji}</span>
      <span className="hero__floating-card-label">{label}</span>
    </div>
  )
}

export default function Hero() {
  const orbRef = useRef(null)

  useEffect(() => {
    const handleMove = (e) => {
      if (!orbRef.current) return
      const { clientX, clientY } = e
      const x = (clientX / window.innerWidth - 0.5) * 30
      const y = (clientY / window.innerHeight - 0.5) * 20
      orbRef.current.style.transform = `translate(${x}px, ${y}px)`
    }
    window.addEventListener('mousemove', handleMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  return (
    <section className="hero" id="hero">
      {/* Background orbs */}
      <div className="hero__bg" ref={orbRef}>
        <div className="hero__orb hero__orb--gold" />
        <div className="hero__orb hero__orb--rose" />
        <div className="hero__orb hero__orb--purple" />
      </div>

      {/* Grid overlay */}
      <div className="hero__grid" />

      <div className="hero__content container">
        <div className="hero__text">
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            <span>Crafted for every heart — 50,000+ memories made</span>
          </div>

          <h1 className="hero__headline display-xl">
            Say it with<br />
            <em className="gradient-text">a website</em><br />
            they'll keep forever
          </h1>

          <p className="hero__sub">
            HeartNote transforms your words, photos, and music into stunning personalised websites.
            For birthdays, anniversaries, proposals — every moment that deserves more than a text message.
          </p>

          <div className="hero__cta-row">
            <Button variant="primary" size="lg" href="#get-started">
              Create Your HeartNote
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Button>
            <Button variant="ghost" size="lg" href="#templates">
              Browse Templates
            </Button>
          </div>

          <div className="hero__social-proof">
            <div className="hero__avatars">
              {[
                { bg: '#c9a96e', letter: 'A' },
                { bg: '#c9645a', letter: 'M' },
                { bg: '#8b7ab5', letter: 'R' },
                { bg: '#5a9bc9', letter: 'P' },
              ].map((av, i) => (
                <div key={i} className="hero__avatar" style={{ background: av.bg, zIndex: 4 - i }}>
                  {av.letter}
                </div>
              ))}
            </div>
            <div>
              <div className="hero__stars">{'★'.repeat(5)}</div>
              <div className="hero__proof-text">Loved by 50,000+ people worldwide</div>
            </div>
          </div>
        </div>

        {/* Floating card preview */}
        <div className="hero__visual">
          <div className="hero__phone-mockup">
            <div className="hero__phone-screen">
              <div className="hero__phone-content">
                <div className="hero__phone-emoji">💌</div>
                <div className="hero__phone-title">Happy Anniversary</div>
                <div className="hero__phone-sub">A love story, curated just for you</div>
                <div className="hero__phone-photos">
                  <div className="hero__phone-photo" style={{ background: 'linear-gradient(135deg, #c9a96e22, #c9645a22)' }} />
                  <div className="hero__phone-photo" style={{ background: 'linear-gradient(135deg, #8b7ab522, #5a9bc922)' }} />
                  <div className="hero__phone-photo" style={{ background: 'linear-gradient(135deg, #c9645a22, #c9a96e22)' }} />
                </div>
                <div className="hero__phone-music">
                  <span>🎵</span>
                  <div className="hero__phone-music-info">
                    <div className="hero__phone-music-title">Our Song</div>
                    <div className="hero__phone-music-sub">Playing now</div>
                  </div>
                  <div className="hero__phone-music-bars">
                    <span/><span/><span/><span/><span/>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {FLOATING_CARDS.map((card, i) => (
            <FloatingCard key={i} {...card} />
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll">
        <div className="hero__scroll-mouse">
          <div className="hero__scroll-wheel" />
        </div>
        <span>Scroll to explore</span>
      </div>
    </section>
  )
}
