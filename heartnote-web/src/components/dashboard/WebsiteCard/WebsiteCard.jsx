import React, { useState } from 'react'
import './WebsiteCard.css'

const STATUS_MAP = {
  live:       { label: 'Live',       cls: 'live'       },
  draft:      { label: 'Draft',      cls: 'draft'      },
  processing: { label: 'Processing', cls: 'processing' },
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function WebsiteCard({ site, index }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const status = STATUS_MAP[site.status] || STATUS_MAP.draft

  return (
    <div
      className="website-card"
      style={{ '--accent': site.accent, '--accent2': site.accent2, animationDelay: `${index * 0.08}s` }}
    >
      {/* Thumbnail */}
      <div className="website-card__thumb">
        <div className="website-card__thumb-bg" />
        <div className="website-card__thumb-emoji">{site.emoji}</div>
        {/* Mockup lines */}
        <div className="website-card__thumb-mock">
          <div className="website-card__mock-line website-card__mock-line--title" />
          <div className="website-card__mock-line website-card__mock-line--sub" />
          <div className="website-card__mock-photos">
            <div /><div /><div />
          </div>
        </div>
        {/* Status badge */}
        <div className={`website-card__status website-card__status--${status.cls}`}>
          <span className="website-card__status-dot" />
          {status.label}
        </div>
      </div>

      {/* Body */}
      <div className="website-card__body">
        <div className="website-card__meta">
          <span className="website-card__category">{site.category}</span>
          <span className="website-card__date">{formatDate(site.createdAt)}</span>
        </div>
        <div className="website-card__title">{site.title}</div>
        {site.status === 'live' && (
          <div className="website-card__visits">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
            {site.visits} visits
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="website-card__actions">
        {site.url ? (
          <a
            href={site.url}
            target="_blank"
            rel="noopener noreferrer"
            className="website-card__btn website-card__btn--primary"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
            Open
          </a>
        ) : (
          <button className="website-card__btn website-card__btn--primary">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
            </svg>
            Edit
          </button>
        )}
        <button className="website-card__btn website-card__btn--ghost">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
          </svg>
          Edit
        </button>
      </div>
    </div>
  )
}
