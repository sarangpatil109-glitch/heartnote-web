import React from 'react'
import './SectionLabel.css'

export default function SectionLabel({ children, center = false }) {
  return (
    <span className={`section-label${center ? ' section-label--center' : ''}`}>
      <span className="section-label__dot" />
      {children}
    </span>
  )
}
