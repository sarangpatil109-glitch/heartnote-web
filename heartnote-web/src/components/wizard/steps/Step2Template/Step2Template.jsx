import React, { useState } from 'react'
import { WIZARD_TEMPLATES } from '../../../../data/wizardData'
import './Step2Template.css'

export default function Step2Template({ category, selected, onSelect }) {
  const [hoveredId, setHoveredId] = useState(null)

  const templates = category
    ? WIZARD_TEMPLATES.filter(t => t.category === category.id)
    : WIZARD_TEMPLATES

  return (
    <div className="step-template">
      <div className="step-header">
        <h2 className="step-title">Choose your template</h2>
        <p className="step-desc">
          {category
            ? `Showing ${templates.length} designs for ${category.label}`
            : 'Browse all available templates'}
        </p>
      </div>

      {templates.length === 0 ? (
        <div className="step-template__empty">
          <span style={{ fontSize: '2.5rem' }}>🎨</span>
          <p>No templates for this category yet. Choose Custom to get started.</p>
        </div>
      ) : (
        <div className="template-grid">
          {templates.map((tpl, i) => {
            const isSelected = selected?.id === tpl.id
            const isHovered  = hoveredId === tpl.id

            return (
              <div
                key={tpl.id}
                className={`tpl-card${isSelected ? ' tpl-card--selected' : ''}`}
                style={{
                  '--tpl-accent':  tpl.accent,
                  '--tpl-accent2': tpl.accent2,
                  animationDelay:  `${i * 0.05}s`,
                }}
                onMouseEnter={() => setHoveredId(tpl.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => onSelect(tpl)}
              >
                {/* Popular badge */}
                {tpl.popular && (
                  <div className="tpl-card__popular">Popular</div>
                )}

                {/* Thumbnail */}
                <div className="tpl-card__thumb">
                  <div className="tpl-card__thumb-bg" />
                  <div className="tpl-card__emoji">{tpl.emoji}</div>
                  {/* Mockup lines */}
                  <div className="tpl-card__mockup">
                    <div className="tpl-card__mock-line tpl-card__mock-line--title" />
                    <div className="tpl-card__mock-line tpl-card__mock-line--sub" />
                    <div className="tpl-card__mock-photos">
                      <div /><div /><div />
                    </div>
                  </div>

                  {/* Hover / selected overlay */}
                  <div className={`tpl-card__overlay${(isHovered || isSelected) ? ' tpl-card__overlay--visible' : ''}`}>
                    <button
                      className="tpl-card__use-btn"
                      onClick={(e) => { e.stopPropagation(); onSelect(tpl) }}
                    >
                      {isSelected ? '✓ Selected' : 'Use This'}
                    </button>
                  </div>

                  {/* Selected ring */}
                  {isSelected && (
                    <div className="tpl-card__selected-ring">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="tpl-card__info">
                  <div className="tpl-card__name">{tpl.name}</div>
                  <div className={`tpl-card__badge tpl-card__badge--${tpl.badge.toLowerCase()}`}>
                    {tpl.badge}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
