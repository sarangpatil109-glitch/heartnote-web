import React, { useState, useEffect } from 'react'
import Sidebar from '../Sidebar/Sidebar'
import Topbar from '../Topbar/Topbar'
import './DashboardLayout.css'

export default function DashboardLayout({ children, activePage, theme, onThemeToggle }) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  // Auto-collapse sidebar on smaller desktops
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1100px)')
    const handler = (e) => {
      if (e.matches) setSidebarCollapsed(true)
      else setSidebarCollapsed(false)
    }
    handler(mq)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  // Close mobile drawer on resize
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 769px)')
    const handler = (e) => { if (e.matches) setMobileOpen(false) }
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  return (
    <div className={`dash-shell${sidebarCollapsed ? ' dash-shell--collapsed' : ''}`}>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div className="dash-backdrop" onClick={() => setMobileOpen(false)} />
      )}

      <Sidebar
        activePage={activePage}
        collapsed={sidebarCollapsed}
        onCollapse={() => setSidebarCollapsed(c => !c)}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      <div className="dash-main">
        <Topbar
          theme={theme}
          onThemeToggle={onThemeToggle}
          onMenuToggle={() => setMobileOpen(o => !o)}
          sidebarCollapsed={sidebarCollapsed}
        />
        <div className="dash-content">
          {children}
        </div>
      </div>
    </div>
  )
}
