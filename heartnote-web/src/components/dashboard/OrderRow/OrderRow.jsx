import React from 'react'
import './OrderRow.css'

const STATUS_MAP = {
  paid:     { label: 'Paid',     cls: 'paid'     },
  free:     { label: 'Free',     cls: 'free'     },
  refunded: { label: 'Refunded', cls: 'refunded' },
  pending:  { label: 'Pending',  cls: 'pending'  },
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function OrderRow({ order, index }) {
  const status = STATUS_MAP[order.status] || STATUS_MAP.pending

  return (
    <div className="order-row" style={{ animationDelay: `${index * 0.06}s` }}>
      <div className="order-row__id">
        <span className="order-row__id-text">{order.id}</span>
      </div>
      <div className="order-row__title">{order.websiteTitle}</div>
      <div className="order-row__plan">{order.plan}</div>
      <div className="order-row__amount">
        {order.amount === 0 ? (
          <span className="order-row__free">Free</span>
        ) : (
          <span>{order.currency}{order.amount.toLocaleString('en-IN')}</span>
        )}
      </div>
      <div className="order-row__date">{formatDate(order.createdAt)}</div>
      <div className="order-row__status">
        <span className={`order-row__badge order-row__badge--${status.cls}`}>
          {status.label}
        </span>
      </div>
    </div>
  )
}
