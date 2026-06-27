import React, { useState } from 'react'
import './Step6Preview.css'

const DEVICES = [
  {
    id: 'desktop',
    label: 'Desktop',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
  },
  {
    id: 'tablet',
    label: 'Tablet',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="4" y="2" width="16" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="3" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: 'mobile',
    label: 'Mobile',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="3" strokeLinecap="round"/>
      </svg>
    ),
  },
]

export default function Step6Preview({ wizardData }) {
  const [device, setDevice] = useState('desktop')

  const { category, template, details, media, music } = wizardData
  const accent  = template?.accent  || '#c9a96e'
  const accent2 = template?.accent2 || '#c9645a'
  const emoji   = category?.emoji   || '💌'

  const photos = media.filter(m => m.type === 'image')

  return (
    <div className="step-preview">
      <div className="step-header">
        <h2 className="step-title">Here's your HeartNote</h2>
        <p className="step-desc">A live preview of how your page will look. You can still go back and change anything.</p>
      </div>

      {/* Device switcher */}
      <div className="preview-switcher">
        {DEVICES.map(d => (
          <button
            key={d.id}
            className={`preview-switcher__btn${device === d.id ? ' preview-switcher__btn--active' : ''}`}
            onClick={() => setDevice(d.id)}
          >
            {d.icon}
            <span>{d.label}</span>
          </button>
        ))}
      </div>

      {/* Device frame */}
      <div className={`preview-stage preview-stage--${device}`}>
        <div className={`preview-frame preview-frame--${device}`}>
          {/* Browser bar (desktop/tablet) */}
          {device !== 'mobile' && (
            <div className="preview-frame__bar">
              <div className="preview-frame__dots">
                <span className="preview-frame__dot preview-frame__dot--red"/>
                <span className="preview-frame__dot preview-frame__dot--yellow"/>
                <span className="preview-frame__dot preview-frame__dot--green"/>
              </div>
              <div className="preview-frame__url">heartnote.in/s/your-page</div>
            </div>
          )}

          {/* Notch (mobile) */}
          {device === 'mobile' && <div className="preview-frame__notch" />}

          {/* Page content */}
          <div className="preview-page" style={{ '--pg-accent': accent, '--pg-accent2': accent2 }}>
            {/* Hero */}
            <div className="preview-page__hero">
              <div className="preview-page__hero-bg" />
              <div className="preview-page__emoji">{emoji}</div>
              {details?.toName && (
                <div className="preview-page__to">For {details.toName}</div>
              )}
              <div className="preview-page__title">
                {template?.name || 'Your HeartNote'}
              </div>
              {details?.quote && (
                <div className="preview-page__quote">"{details.quote}"</div>
              )}
            </div>

            {/* Message */}
            {details?.message && (
              <div className="preview-page__section">
                <div className="preview-page__section-label">A message for you</div>
                <p className="preview-page__message">
                  {details.message.slice(0, 180)}{details.message.length > 180 ? '…' : ''}
                </p>
                {details.fromName && (
                  <div className="preview-page__from">— {details.fromName}</div>
                )}
              </div>
            )}

            {/* Photo gallery preview */}
            {photos.length > 0 && (
              <div className="preview-page__section">
                <div className="preview-page__section-label">Memories</div>
                <div className="preview-page__gallery">
                  {photos.slice(0, 6).map((p, i) => (
                    <div key={p.id} className="preview-page__photo" style={{ animationDelay: `${i * 0.06}s` }}>
                      <img src={p.previewUrl} alt="" />
                    </div>
                  ))}
                  {photos.length > 6 && (
                    <div className="preview-page__photo preview-page__photo--more">
                      +{photos.length - 6}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Music strip */}
            {music && (
              <div className="preview-page__music">
                <div className="preview-page__music-icon">🎵</div>
                <div className="preview-page__music-info">
                  <div className="preview-page__music-title">{music.title || 'Custom Track'}</div>
                  <div className="preview-page__music-artist">{music.artist || ''}</div>
                </div>
                <div className="preview-page__music-bars">
                  <span/><span/><span/><span/>
                </div>
              </div>
            )}

            {/* Special date */}
            {details?.specialDate && (
              <div className="preview-page__date">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
                {new Date(details.specialDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
              </div>
            )}

            {/* Footer */}
            <div className="preview-page__footer">
              Made with HeartNote 💗
            </div>
          </div>

          {/* Mobile home bar */}
          {device === 'mobile' && <div className="preview-frame__home-bar" />}
        </div>
      </div>

      <p className="preview-note">
        This is a simplified preview. The final page will be fully animated and responsive.
      </p>
    </div>
  )
}
