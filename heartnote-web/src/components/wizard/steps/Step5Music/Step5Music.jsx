import React, { useState } from 'react'
import { WIZARD_MUSIC_TRACKS } from '../../../../data/wizardData'
import './Step5Music.css'

export default function Step5Music({ selected, onSelect }) {
  const [playing, setPlaying] = useState(null)

  const togglePlay = (e, trackId) => {
    e.stopPropagation()
    setPlaying(p => p === trackId ? null : trackId)
  }

  return (
    <div className="step-music">
      <div className="step-header">
        <h2 className="step-title">Set the mood with music</h2>
        <p className="step-desc">Your track plays automatically when they open your HeartNote.</p>
      </div>

      {/* Track grid */}
      <div className="music-grid">
        {WIZARD_MUSIC_TRACKS.map((track, i) => {
          const isSelected = selected?.id === track.id
          const isPlaying  = playing === track.id

          return (
            <div
              key={track.id}
              className={`music-card${isSelected ? ' music-card--selected' : ''}`}
              style={{ '--track-accent': track.accent, animationDelay: `${i * 0.04}s` }}
              onClick={() => onSelect(isSelected ? null : track)}
            >
              {/* Album art */}
              <div className="music-card__art">
                <div className="music-card__art-bg" />
                <div className="music-card__art-icon">
                  {isPlaying ? (
                    /* Animated bars */
                    <div className="music-card__bars">
                      <span/><span/><span/><span/>
                    </div>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>
                    </svg>
                  )}
                </div>

                {/* Play button */}
                <button
                  className="music-card__play"
                  onClick={(e) => togglePlay(e, track.id)}
                  aria-label={isPlaying ? 'Pause' : 'Play preview'}
                >
                  {isPlaying ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>
                    </svg>
                  ) : (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="5 3 19 12 5 21 5 3"/>
                    </svg>
                  )}
                </button>
              </div>

              {/* Info */}
              <div className="music-card__info">
                <div className="music-card__title">{track.title}</div>
                <div className="music-card__artist">{track.artist}</div>
                <div className="music-card__meta">
                  <span className="music-card__mood">{track.mood}</span>
                  <span className="music-card__duration">{track.duration}</span>
                </div>
              </div>

              {/* Selected ring */}
              {isSelected && (
                <div className="music-card__check">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Upload own track */}
      <div className="music-upload">
        <div className="music-upload__label">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="16 16 12 12 8 16"/>
            <line x1="12" y1="12" x2="12" y2="21"/>
            <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>
          </svg>
          Upload your own MP3
        </div>
        <button
          className={`music-upload__btn${selected?.id === 'upload' ? ' music-upload__btn--active' : ''}`}
          onClick={() => onSelect({ id: 'upload', title: 'My Upload', artist: 'Custom' })}
        >
          {selected?.id === 'upload' ? '✓ Custom track selected' : 'Choose MP3 File'}
        </button>
        <p className="music-upload__note">Premium plan only · Max 10 MB · MP3, M4A, WAV</p>
      </div>

      {/* Skip note */}
      <button className="music-skip" onClick={() => onSelect(null)}>
        {selected ? 'Remove music — no background track' : 'Skip — no background music'}
      </button>
    </div>
  )
}
