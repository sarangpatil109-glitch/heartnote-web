import React from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../components/dashboard/DashboardLayout/DashboardLayout'
import WelcomeCard from '../components/dashboard/WelcomeCard/WelcomeCard'
import QuickActionCard from '../components/dashboard/QuickActionCard/QuickActionCard'
import WebsiteCard from '../components/dashboard/WebsiteCard/WebsiteCard'
import OrderRow from '../components/dashboard/OrderRow/OrderRow'
import EmptyState from '../components/dashboard/EmptyState/EmptyState'
import { useTheme } from '../hooks/useTheme'
import { MOCK_WEBSITES, MOCK_ORDERS } from '../data/mockData'
import './DashboardPage.css'

const QUICK_ACTIONS = [
  {
    id: 'create',
    title: 'Create Website',
    desc: 'Start a new HeartNote from scratch',
    accent: '#c9a96e',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="9"/>
        <line x1="12" y1="8" x2="12" y2="16"/>
        <line x1="8" y1="12" x2="16" y2="12"/>
      </svg>
    ),
  },
  {
    id: 'templates',
    title: 'Browse Templates',
    desc: 'Explore 40+ premium designs',
    accent: '#c9645a',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="7" height="7" rx="1.5"/>
        <rect x="14" y="3" width="7" height="7" rx="1.5"/>
        <rect x="3" y="14" width="7" height="7" rx="1.5"/>
        <rect x="14" y="14" width="7" height="7" rx="1.5"/>
      </svg>
    ),
  },
  {
    id: 'orders',
    title: 'View Orders',
    desc: 'Track your payments & history',
    accent: '#8b7ab5',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="9" y1="13" x2="15" y2="13"/>
        <line x1="9" y1="17" x2="12" y2="17"/>
      </svg>
    ),
  },
]

// Show only the 3 most recent websites
const RECENT_WEBSITES = MOCK_WEBSITES.slice(0, 3)
// Show only the 4 most recent orders
const RECENT_ORDERS = MOCK_ORDERS.slice(0, 4)

const ORDER_TABLE_HEADERS = ['Order ID', 'Website', 'Plan', 'Amount', 'Date', 'Status']

export default function DashboardPage() {
  const navigate = useNavigate()
  const { theme, toggle } = useTheme()

  const hasWebsites = RECENT_WEBSITES.length > 0
  const hasOrders = RECENT_ORDERS.length > 0

  return (
    <DashboardLayout activePage="dashboard" theme={theme} onThemeToggle={toggle}>
      <div className="dash-page">

        {/* Welcome Card */}
        <WelcomeCard onCreateClick={() => navigate('/dashboard/create')} />

        {/* Quick Actions */}
        <section className="dash-section">
          <div className="dash-section__head">
            <h2 className="dash-section__title">Quick Actions</h2>
          </div>
          <div className="dash-qa-grid">
            {QUICK_ACTIONS.map(action => (
              <QuickActionCard
                key={action.id}
                icon={action.icon}
                title={action.title}
                desc={action.desc}
                accent={action.accent}
                onClick={() => {
                  if (action.id === 'orders') navigate('/dashboard/orders')
                  else if (action.id === 'templates') navigate('/#templates')
                  else navigate('/dashboard/create')
                }}
              />
            ))}
          </div>
        </section>

        {/* Recent Websites */}
        <section className="dash-section">
          <div className="dash-section__head">
            <h2 className="dash-section__title">Recent Websites</h2>
            {hasWebsites && (
              <button className="dash-section__link" onClick={() => navigate('/dashboard/websites')}>
                View all
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
            )}
          </div>

          {hasWebsites ? (
            <div className="dash-websites-grid">
              {RECENT_WEBSITES.map((site, i) => (
                <WebsiteCard key={site.id} site={site} index={i} />
              ))}
            </div>
          ) : (
            <div className="dash-empty-wrap glass">
              <EmptyState
                title="No websites yet"
                desc="Create your first HeartNote and turn your feelings into something beautiful."
                ctaLabel="Create First Website"
                onCtaClick={() => navigate('/dashboard/create')}
              />
            </div>
          )}
        </section>

        {/* Recent Orders */}
        <section className="dash-section dash-section--last">
          <div className="dash-section__head">
            <h2 className="dash-section__title">Recent Orders</h2>
            {hasOrders && (
              <button className="dash-section__link" onClick={() => navigate('/dashboard/orders')}>
                View all
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
            )}
          </div>

          {hasOrders ? (
            <div className="dash-orders-table glass">
              {/* Table header */}
              <div className="orders-table-head">
                {ORDER_TABLE_HEADERS.map(h => (
                  <span key={h} className="orders-table-head__cell">{h}</span>
                ))}
              </div>
              {/* Rows */}
              {RECENT_ORDERS.map((order, i) => (
                <OrderRow key={order.id} order={order} index={i} />
              ))}
            </div>
          ) : (
            <div className="dash-empty-wrap glass">
              <EmptyState
                title="No orders yet"
                desc="When you upgrade or purchase a plan, your orders will appear here."
              />
            </div>
          )}
        </section>

      </div>
    </DashboardLayout>
  )
}
