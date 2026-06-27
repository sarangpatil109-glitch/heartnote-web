import React from 'react'
import Button from '../ui/Button'
import './Pricing.css'

export default function PricingCard({ plan, annual }) {
  const price = annual ? plan.priceAnnual : plan.priceMonthly
  const savings = annual && plan.priceMonthly > 0
    ? Math.round((1 - plan.priceAnnual / plan.priceMonthly) * 100)
    : 0

  return (
    <div className={`pricing-card glass${plan.popular ? ' pricing-card--popular' : ''}`}>
      {plan.popular && (
        <div className="pricing-card__popular-badge">Most Popular</div>
      )}

      <div className="pricing-card__header">
        <div className="pricing-card__icon">{plan.icon}</div>
        <div>
          <div className="pricing-card__name">{plan.name}</div>
          <div className="pricing-card__tagline">{plan.tagline}</div>
        </div>
      </div>

      <div className="pricing-card__price">
        {price === 0 ? (
          <span className="pricing-card__amount">Free</span>
        ) : (
          <>
            <span className="pricing-card__currency">₹</span>
            <span className="pricing-card__amount">{price}</span>
            <span className="pricing-card__period">/{annual ? 'yr' : 'mo'}</span>
          </>
        )}
        {savings > 0 && (
          <span className="pricing-card__savings">Save {savings}%</span>
        )}
      </div>

      <div className="pricing-card__divider" />

      <ul className="pricing-card__features">
        {plan.features.map((f, i) => (
          <li key={i} className={`pricing-card__feature${f.disabled ? ' pricing-card__feature--disabled' : ''}`}>
            {f.disabled ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            )}
            <span>{f.text}</span>
          </li>
        ))}
      </ul>

      <Button
        variant={plan.popular ? 'primary' : 'ghost'}
        size="md"
        href="#get-started"
        style={{ width: '100%', justifyContent: 'center' }}
      >
        {plan.cta}
      </Button>
    </div>
  )
}
