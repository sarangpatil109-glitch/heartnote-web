import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import LandingPage from './pages/LandingPage'
import DashboardPage from './pages/DashboardPage'
import CreatePage from './pages/CreatePage'
import { useTheme } from './hooks/useTheme'
import { apiService } from './services/api'

function LandingWrapper() {
  const { theme, toggle } = useTheme()
  return (
    <>
      <Navbar theme={theme} onThemeToggle={toggle} />
      <LandingPage />
    </>
  )
}

function MyWebsiteRedirector() {
  const location = useLocation()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [statusText, setStatusText] = useState('Initiating check...')

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const orderId = params.get('order')
    
    if (!orderId) {
      setError('No order ID found in verification redirect.')
      setLoading(false)
      return
    }

    let isMounted = true
    let retries = 0
    const maxRetries = 40 // 40 * 2s = 80s max polling
    let timer

    const pollStatus = async () => {
      try {
        if (!isMounted) return
        const data = await apiService.getPaymentStatus(orderId)
        
        if (!isMounted) return

        if (data.status === 'live') {
          setStatusText('Your HeartNote is live! Redirecting...')
          setTimeout(() => {
            if (isMounted) {
              // Register customer mapping for Customer Portal
              try {
                const meta = JSON.parse(sessionStorage.getItem("hn_customer_meta") || "{}")
                if (meta.email) {
                  apiService.registerCustomer({
                    email: meta.email,
                    phone: meta.phone || '',
                    name: data.recipientName || 'Customer',
                    orderId: orderId
                  }).catch(() => {})
                }
              } catch (_) {}

              const finalUrl = data.websiteUrl || `${window.location.origin}/w/${data.websiteId}`
              window.location.replace(finalUrl)
            }
          }, 1200)
          return
        }

        if (data.status === 'failed' || data.status === 'payment_failed' || data.status === 'abandoned') {
          setError(`Order processing stopped with status: ${data.status.replace('_', ' ')}`)
          setLoading(false)
          return
        }

        retries++
        if (retries >= maxRetries) {
          setError('Generation is taking longer than expected. Please check your Dashboard shortly.')
          setLoading(false)
          return
        }

        if (retries > 15) {
          setStatusText('Almost there! Finalizing assets on storage bucket...')
        } else if (retries > 8) {
          setStatusText('Compiling custom HTML templates & themes...')
        } else if (retries > 3) {
          setStatusText('Payment confirmed! Initiating site compiler...')
        } else {
          setStatusText('Checking payment authorization status...')
        }

        timer = setTimeout(pollStatus, 2000)
      } catch (err) {
        console.error('[MyWebsiteRedirector] Polling error:', err)
        retries++
        if (retries >= maxRetries) {
          setError(err.message || 'Error occurred while verifying payment status.')
          setLoading(false)
        } else {
          timer = setTimeout(pollStatus, 2000)
        }
      }
    }

    pollStatus()

    return () => {
      isMounted = false
      clearTimeout(timer)
    }
  }, [location])

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      background: '#0a0c14',
      color: '#ede8df',
      fontFamily: '"Inter", system-ui, sans-serif',
      padding: '2rem',
      textAlign: 'center'
    }}>
      <div style={{
        maxWidth: '440px',
        background: '#111422',
        padding: '40px 32px',
        borderRadius: '20px',
        border: '1px solid rgba(237,232,223,.07)',
        boxShadow: '0 24px 64px rgba(0,0,0,.45)'
      }}>
        {loading ? (
          <>
            <div style={{ position: 'relative', width: '80px', height: '80px', margin: '0 auto 24px' }}>
              <div style={{
                position: 'absolute',
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                border: '2px solid #c9645a',
                animation: 'pulseAnim 2s infinite cubic-bezier(0.215, 0.61, 0.355, 1)'
              }} />
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'rgba(201,100,90,.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#c9645a'
              }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                </svg>
              </div>
            </div>
            <h1 style={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontSize: '1.75rem',
              fontWeight: 600,
              marginBottom: '10px'
            }}>Generating your website...</h1>
            <p style={{ color: '#7a7485', fontSize: '0.9rem', marginBottom: '24px', lineHeight: 1.5 }}>
              Please do not close this window. We are creating your custom gift site.
            </p>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              fontSize: '0.825rem',
              color: '#c9a96e',
              background: 'rgba(201,169,110,.10)',
              padding: '10px 16px',
              borderRadius: '10px',
              border: '1px solid rgba(201,169,110,.22)'
            }}>
              <div style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: '#c9a96e',
                animation: 'pulseDot 1.2s ease-in-out infinite'
              }} />
              <span>{statusText}</span>
            </div>
          </>
        ) : (
          <>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'rgba(217,83,79,.12)',
              color: '#d9534f',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px'
            }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16" strokeWidth="3" strokeLinecap="round"/>
              </svg>
            </div>
            <h1 style={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontSize: '1.65rem',
              fontWeight: 600,
              color: '#ede8df',
              marginBottom: '10px'
            }}>Something went wrong</h1>
            <p style={{ color: '#7a7485', fontSize: '0.875rem', marginBottom: '24px', lineHeight: 1.5 }}>
              {error}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button
                onClick={() => window.location.reload()}
                style={{
                  width: '100%',
                  padding: '12px 20px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #c9645a 0%, #a84a41 100%)',
                  color: '#fff',
                  border: 'none',
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  cursor: 'pointer'
                }}
              >
                Try Checking Again
              </button>
              <a
                href="/dashboard"
                style={{
                  width: '100%',
                  padding: '12px 20px',
                  borderRadius: '10px',
                  background: 'transparent',
                  color: '#7a7485',
                  border: '1px solid rgba(237,232,223,.07)',
                  textDecoration: 'none',
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  display: 'block',
                  boxSizing: 'border-box'
                }}
              >
                Go to Dashboard
              </a>
            </div>
          </>
        )}
        <style>{`
          @keyframes pulseAnim {
            0% { transform: scale(1); opacity: 0.8; }
            100% { transform: scale(1.4); opacity: 0; }
          }
          @keyframes pulseDot {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: .4; transform: scale(.75); }
          }
        `}</style>
      </div>
    </div>
  )
}

function CustomerFormRedirector() {
  useEffect(() => {
    window.location.replace('/dashboard/create')
  }, [])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingWrapper />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/dashboard/create" element={<CreatePage />} />
        <Route path="/my-website" element={<MyWebsiteRedirector />} />
        <Route path="/customer-form.html" element={<CustomerFormRedirector />} />
        <Route path="/dashboard/*" element={<DashboardPage />} />
      </Routes>
    </BrowserRouter>
  )
}
