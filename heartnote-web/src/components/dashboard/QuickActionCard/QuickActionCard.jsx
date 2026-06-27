import React from 'react'
import './QuickActionCard.css'

export default function QuickActionCard({ icon, title, desc, accent, onClick }) {
  return (
    <button
      className="qa-card"
      style={{ '--qa-accent': accent }}
      onClick={onClick}
    >
      <div className="qa-card__icon">{icon}</div>
      <div className="qa-card__text">
        <div className="qa-card__title">{title}</div>
        <div className="qa-card__desc">{desc}</div>
      </div>
      <div className="qa-card__arrow">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </div>
    </button>
  )
}
