import React from 'react'
import './EmptyState.css'

export default function EmptyState({ title, desc, ctaLabel, onCtaClick }) {
  return (
    <div className="empty-state">
      {/* SVG Illustration */}
      <div className="empty-state__illus">
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
          <defs>
            <linearGradient id="esGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#c9a96e" stopOpacity="0.3"/>
              <stop offset="100%" stopColor="#c9645a" stopOpacity="0.3"/>
            </linearGradient>
            <linearGradient id="esGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#c9a96e"/>
              <stop offset="100%" stopColor="#c9645a"/>
            </linearGradient>
          </defs>
          {/* Background circle */}
          <circle cx="60" cy="60" r="56" fill="url(#esGrad)" />
          {/* Envelope body */}
          <rect x="22" y="38" width="76" height="52" rx="6" fill="none" stroke="url(#esGrad2)" strokeWidth="2.5"/>
          {/* Envelope flap */}
          <path d="M22 44 L60 68 L98 44" stroke="url(#esGrad2)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          {/* Heart inside */}
          <path
            d="M60 58.5C60 58.5 52 52 52 46.5C52 43.4 54.7 41 58 41C59.1 41 60 41.9 60 41.9C60 41.9 60.9 41 62 41C65.3 41 68 43.4 68 46.5C68 52 60 58.5 60 58.5Z"
            fill="url(#esGrad2)"
            opacity="0.7"
          />
          {/* Sparkles */}
          <circle cx="88" cy="32" r="3" fill="#c9a96e" opacity="0.6"/>
          <circle cx="30" cy="28" r="2" fill="#c9645a" opacity="0.5"/>
          <circle cx="94" cy="80" r="2" fill="#c9a96e" opacity="0.4"/>
        </svg>
      </div>

      <div className="empty-state__text">
        <h3 className="empty-state__title">{title}</h3>
        <p className="empty-state__desc">{desc}</p>
      </div>

      {ctaLabel && (
        <button className="empty-state__cta" onClick={onCtaClick}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <circle cx="12" cy="12" r="9"/>
            <line x1="12" y1="8" x2="12" y2="16"/>
            <line x1="8" y1="12" x2="16" y2="12"/>
          </svg>
          {ctaLabel}
        </button>
      )}
    </div>
  )
}
