import React from 'react'
import { WIZARD_PRICING } from '../../../../data/wizardData'
import './Step7Summary.css'

function SummaryRow({ icon, label, value, accent }) {
  return (
    <div className="summary-row" style={accent ? { '--row-accent': accent } : {}}>
      <span className="summary-row__icon">{icon}</span>
      <span className="summary-row__label">{label}</span>
      <span className="summary-row__value">{value}</span>
    </div>
  )
}

export default function Step7Summary({ wizardData, onGenerate, generating }) {
  const { category, template, details, media, music } = wizardData

  const photos = media.filter(m => m.type === 'image')
  const videos = media.filter(m => m.type === 'video')

  // Determine plan: has videos or music → Premium
  const plan = videos.length > 0 || music ? WIZARD_PRICING.premium : WIZARD_PRICING.starter
  const isFree = plan.price === 0

  const summaryItems = [
    {
      icon: '✦',
      label: 'Category',
      value: category ? `${category.emoji} ${category.label}` : 'Not selected',
    },
    {
      icon: '◈',
      label: 'Template',
      value: template?.name || 'Not selected',
    },
    {
      icon: '✎',
      label: 'From → To',
      value: details?.fromName && details?.toName
        ? `${details.fromName} → ${details.toName}`
        : details?.fromName || '—',
    },
    {
      icon: '⬛',
      label: 'Photos',
      value: photos.length > 0 ? `${photos.length} photo${photos.length !== 1 ? 's' : ''}` : 'None',
    },
    {
      icon: '▷',
      label: 'Videos',
      value: videos.length > 0 ? `${videos.length} video${videos.length !== 1 ? 's' : ''}` : 'None',
    },
    {
      icon: '♫',
      label: 'Music',
      value: music ? `${music.title}` : 'No background music',
    },
    {
      icon: '⌗',
      label: 'Special Date',
      value: details?.specialDate
        ? new Date(details.specialDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
        : 'Not set',
    },
  ]

  const PLAN_FEATURES = {
    starter: [
      '1 HeartNote website',
      'Up to 10 photos',
      'Custom message',
      'Shareable link',
    ],
    premium: [
      '1 HeartNote website',
      'Up to 50 HD photos',
      'Video support',
      'Background music player',
      'QR code sharing',
      'Password protection',
    ],
  }

  const planKey = plan.name.toLowerCase()
  const features = PLAN_FEATURES[planKey] || PLAN_FEATURES.starter

  return (
    <div className="step-summary">
      <div className="step-header">
        <h2 className="step-title">Almost there 🎉</h2>
        <p className="step-desc">Review your HeartNote before we bring it to life.</p>
      </div>

      <div className="summary-layout">
        {/* Left: summary list */}
        <div className="summary-list glass">
          <div className="summary-list__head">Your HeartNote Summary</div>
          {summaryItems.map((item, i) => (
            <SummaryRow key={i} {...item} />
          ))}
        </div>

        {/* Right: pricing card */}
        <div className="summary-pricing glass">
          <div className="summary-pricing__plan">
            <div className="summary-pricing__plan-name">{plan.name} Plan</div>
            {isFree ? (
              <div className="summary-pricing__price">Free</div>
            ) : (
              <div className="summary-pricing__price">
                <span className="summary-pricing__currency">₹</span>
                {plan.price}
              </div>
            )}
            {!isFree && (
              <div className="summary-pricing__sub">One-time payment · No subscription</div>
            )}
          </div>

          <div className="summary-pricing__divider" />

          <ul className="summary-pricing__features">
            {features.map((f, i) => (
              <li key={i} className="summary-pricing__feature">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                {f}
              </li>
            ))}
          </ul>

          <div className="summary-pricing__divider" />

          {/* Auto-select note */}
          {videos.length > 0 || music ? (
            <div className="summary-pricing__note summary-pricing__note--upgrade">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16" strokeWidth="3" strokeLinecap="round"/>
              </svg>
              Premium auto-selected: you added {music ? 'music' : ''}{music && videos.length ? ' + ' : ''}{videos.length > 0 ? 'video' : ''}
            </div>
          ) : (
            <div className="summary-pricing__note">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16" strokeWidth="3" strokeLinecap="round"/>
              </svg>
              Add music or videos to unlock Premium features.
            </div>
          )}

          {/* Generate CTA */}
          <button
            className="summary-pricing__cta"
            onClick={onGenerate}
            disabled={generating}
          >
            {generating ? (
              <>
                <span className="summary-pricing__spinner" />
                Generating your HeartNote…
              </>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
                {isFree ? 'Generate My HeartNote' : 'Continue to Payment'}
              </>
            )}
          </button>

          <p className="summary-pricing__safe">
            🔒 SSL encrypted · 30-day happiness guarantee
          </p>
        </div>
      </div>
    </div>
  )
}
