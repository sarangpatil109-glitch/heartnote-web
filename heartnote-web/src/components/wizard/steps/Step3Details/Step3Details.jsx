import React, { useState, useEffect } from 'react'
import './Step3Details.css'

const MSG_MAX = 500
const QUOTE_MAX = 150

function Field({ label, required, children, error, hint }) {
  return (
    <div className={`form-field${error ? ' form-field--error' : ''}`}>
      <label className="form-field__label">
        {label}
        {required && <span className="form-field__req">*</span>}
      </label>
      {children}
      {error && <span className="form-field__error">{error}</span>}
      {hint && !error && <span className="form-field__hint">{hint}</span>}
    </div>
  )
}

export default function Step3Details({ data, onChange, errors }) {
  const [touched, setTouched] = useState({})

  const touch = (field) => setTouched(t => ({ ...t, [field]: true }))

  const handleChange = (field, value) => {
    onChange({ ...data, [field]: value })
  }

  const msgLen   = (data.message || '').length
  const quoteLen = (data.quote   || '').length

  return (
    <div className="step-details">
      <div className="step-header">
        <h2 className="step-title">Tell us the story</h2>
        <p className="step-desc">These personal details shape every line of your HeartNote.</p>
      </div>

      <div className="details-form">
        {/* Row: From / To */}
        <div className="details-form__row">
          <Field
            label="From (Your Name)"
            required
            error={touched.fromName && errors.fromName}
          >
            <input
              className="form-input"
              type="text"
              placeholder="e.g. Priya"
              value={data.fromName || ''}
              onChange={e => handleChange('fromName', e.target.value)}
              onBlur={() => touch('fromName')}
              maxLength={60}
            />
          </Field>

          <Field
            label="To (Their Name)"
            required
            error={touched.toName && errors.toName}
          >
            <input
              className="form-input"
              type="text"
              placeholder="e.g. Rohan"
              value={data.toName || ''}
              onChange={e => handleChange('toName', e.target.value)}
              onBlur={() => touch('toName')}
              maxLength={60}
            />
          </Field>
        </div>

        {/* Message */}
        <Field
          label="Your Message"
          required
          error={touched.message && errors.message}
          hint={`This appears as the heart of your HeartNote.`}
        >
          <div className="form-textarea-wrap">
            <textarea
              className="form-textarea"
              placeholder="Write from the heart. Tell them what they mean to you, what you remember, what you feel right now…"
              value={data.message || ''}
              onChange={e => handleChange('message', e.target.value)}
              onBlur={() => touch('message')}
              maxLength={MSG_MAX}
              rows={5}
            />
            <div className={`form-char-count${msgLen > MSG_MAX * 0.9 ? ' form-char-count--warn' : ''}`}>
              {msgLen} / {MSG_MAX}
            </div>
          </div>
        </Field>

        {/* Row: Special Date / Quote */}
        <div className="details-form__row">
          <Field
            label="Special Date"
            hint="The date this moment belongs to"
          >
            <input
              className="form-input"
              type="date"
              value={data.specialDate || ''}
              onChange={e => handleChange('specialDate', e.target.value)}
            />
          </Field>

          <Field
            label="Custom Quote"
            hint="Optional — a line that means everything"
          >
            <div className="form-textarea-wrap">
              <input
                className="form-input"
                type="text"
                placeholder="e.g. 'You are my greatest adventure'"
                value={data.quote || ''}
                onChange={e => handleChange('quote', e.target.value)}
                maxLength={QUOTE_MAX}
              />
              <div className="form-char-count" style={{ marginTop: '0.3rem' }}>
                {quoteLen} / {QUOTE_MAX}
              </div>
            </div>
          </Field>
        </div>

        {/* Preview strip */}
        {(data.fromName || data.toName || data.message) && (
          <div className="details-preview">
            <div className="details-preview__label">Live preview</div>
            <div className="details-preview__card glass">
              {(data.toName) && (
                <div className="details-preview__to">For {data.toName} 💌</div>
              )}
              {data.message && (
                <p className="details-preview__msg">
                  "{data.message.slice(0, 120)}{data.message.length > 120 ? '…' : ''}"
                </p>
              )}
              {data.fromName && (
                <div className="details-preview__from">— {data.fromName}</div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
