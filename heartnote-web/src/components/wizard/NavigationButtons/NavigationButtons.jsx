import React from 'react'
import './NavigationButtons.css'

export default function NavigationButtons({
  step,
  totalSteps,
  onBack,
  onNext,
  onSaveDraft,
  nextDisabled = false,
  nextLabel,
  loading = false,
}) {
  const isFirst = step === 1
  const isLast  = step === totalSteps

  const resolvedNextLabel = nextLabel || (isLast ? 'Generate Website' : 'Continue')

  return (
    <div className="nav-btns">
      <div className="nav-btns__inner">
        {/* Back */}
        <button
          className="nav-btns__back"
          onClick={onBack}
          disabled={isFirst}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          Back
        </button>

        <div className="nav-btns__right">
          {/* Save Draft */}
          <button className="nav-btns__draft" onClick={onSaveDraft}>
            Save Draft
          </button>

          {/* Next / Generate */}
          <button
            className={`nav-btns__next${isLast ? ' nav-btns__next--final' : ''}`}
            onClick={onNext}
            disabled={nextDisabled || loading}
          >
            {loading ? (
              <>
                <span className="nav-btns__spinner" />
                Generating…
              </>
            ) : (
              <>
                {resolvedNextLabel}
                {!isLast && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                )}
                {isLast && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                  </svg>
                )}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
