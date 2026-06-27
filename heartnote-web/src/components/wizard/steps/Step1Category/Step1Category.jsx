import React from 'react'
import { WIZARD_CATEGORIES } from '../../../../data/wizardData'
import './Step1Category.css'

export default function Step1Category({ selected, onSelect }) {
  return (
    <div className="step-category">
      <div className="step-header">
        <h2 className="step-title">What's the occasion?</h2>
        <p className="step-desc">Choose the category that best describes your HeartNote.</p>
      </div>

      <div className="category-grid">
        {WIZARD_CATEGORIES.map(cat => {
          const isSelected = selected?.id === cat.id
          return (
            <button
              key={cat.id}
              className={`cat-card${isSelected ? ' cat-card--selected' : ''}`}
              style={{ '--cat-accent': cat.accent, '--cat-accent2': cat.accent2 }}
              onClick={() => onSelect(cat)}
            >
              {/* Selected check */}
              {isSelected && (
                <div className="cat-card__check">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
              )}

              {/* Glow background */}
              <div className="cat-card__glow" />

              {/* Emoji */}
              <div className="cat-card__emoji">{cat.emoji}</div>

              {/* Text */}
              <div className="cat-card__title">{cat.label}</div>
              <div className="cat-card__tagline">{cat.tagline}</div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
