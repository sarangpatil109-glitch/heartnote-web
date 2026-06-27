import React, { useState, useRef } from 'react'

export default function FAQItem({ question, answer, index }) {
  const [open, setOpen] = useState(false)
  const bodyRef = useRef(null)

  return (
    <div className={`faq-item${open ? ' faq-item--open' : ''}`}>
      <button
        className="faq-item__trigger"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
      >
        <span className="faq-item__q">{question}</span>
        <span className="faq-item__icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </span>
      </button>
      <div
        className="faq-item__body"
        ref={bodyRef}
        style={{ maxHeight: open ? bodyRef.current?.scrollHeight + 'px' : 0 }}
      >
        <div className="faq-item__answer">{answer}</div>
      </div>
    </div>
  )
}
