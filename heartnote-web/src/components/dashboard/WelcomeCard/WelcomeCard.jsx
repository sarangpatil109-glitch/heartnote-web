import React, { useMemo } from 'react'
import { MOCK_USER, MOCK_STATS } from '../../../data/mockData'
import './WelcomeCard.css'

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

const STAT_ITEMS = [
  {
    label: 'Total Sites',
    key: 'totalSites',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z"/>
        <path d="M2 12h20"/>
      </svg>
    ),
  },
  {
    label: 'Live Now',
    key: 'liveSites',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    accent: 'green',
  },
  {
    label: 'Total Visits',
    key: 'totalVisits',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>
    ),
  },
  {
    label: 'Orders',
    key: 'totalOrders',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
      </svg>
    ),
  },
]

export default function WelcomeCard({ onCreateClick }) {
  const greeting = useMemo(getGreeting, [])
  const firstName = MOCK_USER.name.split(' ')[0]

  return (
    <div className="welcome-card">
      {/* Background decoration */}
      <div className="welcome-card__orb" />

      <div className="welcome-card__body">
        <div className="welcome-card__left">
          <div className="welcome-card__greeting">
            <span className="welcome-card__wave">👋</span>
            {greeting}, <strong>{firstName}</strong>
          </div>
          <p className="welcome-card__sub">
            Ready to create something unforgettable today?
          </p>
          <button className="welcome-card__cta" onClick={onCreateClick}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="12" cy="12" r="9"/>
              <line x1="12" y1="8" x2="12" y2="16"/>
              <line x1="8" y1="12" x2="16" y2="12"/>
            </svg>
            Create New Website
          </button>
        </div>

        <div className="welcome-card__right">
          <div className="welcome-card__plan-badge">
            <span className="welcome-card__plan-dot" />
            {MOCK_USER.plan} Plan
          </div>
          <div className="welcome-card__stats">
            {STAT_ITEMS.map(item => (
              <div key={item.key} className={`welcome-card__stat${item.accent ? ` welcome-card__stat--${item.accent}` : ''}`}>
                <span className="welcome-card__stat-icon">{item.icon}</span>
                <span className="welcome-card__stat-value">{MOCK_STATS[item.key]}</span>
                <span className="welcome-card__stat-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
