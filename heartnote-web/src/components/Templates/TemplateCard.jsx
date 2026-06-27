import React, { useState } from 'react'
import './Templates.css'

export default function TemplateCard({ template, index }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="template-card"
      style={{
        '--card-accent': template.accent,
        '--card-accent-2': template.accent2,
        '--delay': `${index * 0.08}s`,
        '--tilt': `${template.tilt || 0}deg`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Thumbnail */}
      <div className="template-card__thumb">
        <div className="template-card__bg" />
        <div className="template-card__emoji">{template.emoji}</div>
        <div className="template-card__mockup">
          <div className="template-card__mockup-line template-card__mockup-line--title" />
          <div className="template-card__mockup-line template-card__mockup-line--sub" />
          <div className="template-card__mockup-photos">
            <div /><div /><div />
          </div>
        </div>

        {/* Hover overlay */}
        <div className={`template-card__overlay${hovered ? ' template-card__overlay--visible' : ''}`}>
          <button className="template-card__preview-btn">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
            Preview
          </button>
          <button className="template-card__use-btn">Use This</button>
        </div>
      </div>

      {/* Info */}
      <div className="template-card__info">
        <div className="template-card__meta">
          <span className="template-card__name">{template.name}</span>
          <span className="template-card__category">{template.category}</span>
        </div>
        <div className="template-card__tags">
          {template.tags.map(tag => (
            <span key={tag} className="template-card__tag">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
