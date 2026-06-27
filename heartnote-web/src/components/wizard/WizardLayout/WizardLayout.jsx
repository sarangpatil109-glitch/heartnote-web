import React from 'react'
import { useNavigate } from 'react-router-dom'
import './WizardLayout.css'

export default function WizardLayout({ children, onExit, onSaveDraft }) {
  const navigate = useNavigate()

  const handleExit = () => {
    if (onExit) onExit()
    else navigate('/dashboard')
  }

  return (
    <div className="wiz-shell">
      {/* Minimal top bar */}
      <header className="wiz-topbar">
        <div className="wiz-topbar__logo" onClick={() => navigate('/dashboard')}>
          <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
            <defs>
              <linearGradient id="wizLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#c9a96e"/>
                <stop offset="100%" stopColor="#c9645a"/>
              </linearGradient>
            </defs>
            <path d="M16 28s-12-8-12-16a8 8 0 0 1 12-6.93A8 8 0 0 1 28 12c0 8-12 16-12 16z" fill="url(#wizLogoGrad)"/>
          </svg>
          <span className="wiz-topbar__logo-text">HeartNote</span>
        </div>

        <div className="wiz-topbar__center">
          <span className="wiz-topbar__headline">Create Website</span>
        </div>

        <div className="wiz-topbar__actions">
          <button className="wiz-topbar__draft-btn" onClick={onSaveDraft}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
              <polyline points="17 21 17 13 7 13 7 21"/>
              <polyline points="7 3 7 8 15 8"/>
            </svg>
            Save Draft
          </button>
          <button className="wiz-topbar__exit-btn" onClick={handleExit} aria-label="Exit wizard">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
      </header>

      {/* Step content */}
      <main className="wiz-main">
        {children}
      </main>
    </div>
  )
}
