import React from 'react'
import { WIZARD_STEPS } from '../../../data/wizardData'
import './ProgressBar.css'

export default function ProgressBar({ currentStep, onStepClick }) {
  return (
    <div className="prog-bar">
      <div className="prog-bar__track">
        {WIZARD_STEPS.map((step, i) => {
          const isCompleted = step.id < currentStep
          const isActive    = step.id === currentStep
          const isClickable = step.id < currentStep

          return (
            <React.Fragment key={step.id}>
              {/* Step node */}
              <div className="prog-bar__step">
                <button
                  className={[
                    'prog-bar__node',
                    isCompleted ? 'prog-bar__node--done'   : '',
                    isActive    ? 'prog-bar__node--active' : '',
                    isClickable ? 'prog-bar__node--click'  : '',
                  ].join(' ')}
                  onClick={() => isClickable && onStepClick(step.id)}
                  aria-label={`Step ${step.id}: ${step.label}`}
                  disabled={!isClickable && !isActive}
                >
                  {isCompleted ? (
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  ) : (
                    <span className="prog-bar__node-num">{step.id}</span>
                  )}
                </button>
                <span className={`prog-bar__label${isActive ? ' prog-bar__label--active' : ''}${isCompleted ? ' prog-bar__label--done' : ''}`}>
                  {step.short}
                </span>
              </div>

              {/* Connector line between steps */}
              {i < WIZARD_STEPS.length - 1 && (
                <div className="prog-bar__connector">
                  <div className={`prog-bar__connector-fill${isCompleted ? ' prog-bar__connector-fill--done' : ''}`} />
                </div>
              )}
            </React.Fragment>
          )
        })}
      </div>
    </div>
  )
}
