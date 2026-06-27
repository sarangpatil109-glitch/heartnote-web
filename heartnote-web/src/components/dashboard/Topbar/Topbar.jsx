import React, { useState, useRef, useEffect } from 'react'
import { MOCK_USER, MOCK_NOTIFICATIONS } from '../../../data/mockData'
import './Topbar.css'

export default function Topbar({ theme, onThemeToggle, onMenuToggle }) {
  const [notifOpen, setNotifOpen] = useState(false)
  const [searchFocused, setSearchFocused] = useState(false)
  const notifRef = useRef(null)

  const unreadCount = MOCK_NOTIFICATIONS.filter(n => !n.read).length

  // Close notif panel on outside click
  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <header className="topbar">
      {/* Mobile hamburger */}
      <button className="topbar__hamburger" onClick={onMenuToggle} aria-label="Open menu">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="3" y1="6" x2="21" y2="6"/>
          <line x1="3" y1="12" x2="21" y2="12"/>
          <line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>

      {/* Search */}
      <div className={`topbar__search${searchFocused ? ' topbar__search--focused' : ''}`}>
        <svg className="topbar__search-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input
          type="text"
          className="topbar__search-input"
          placeholder="Search websites, orders…"
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
        />
        <kbd className="topbar__search-kbd">⌘K</kbd>
      </div>

      <div className="topbar__right">
        {/* Theme toggle */}
        <button className="topbar__icon-btn" onClick={onThemeToggle} aria-label="Toggle theme">
          {theme === 'dark' ? (
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="5"/>
              <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
              <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
            </svg>
          ) : (
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          )}
        </button>

        {/* Notifications */}
        <div className="topbar__notif-wrap" ref={notifRef}>
          <button
            className="topbar__icon-btn"
            onClick={() => setNotifOpen(o => !o)}
            aria-label="Notifications"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
            {unreadCount > 0 && (
              <span className="topbar__notif-badge">{unreadCount}</span>
            )}
          </button>

          {notifOpen && (
            <div className="topbar__notif-panel glass">
              <div className="topbar__notif-header">
                <span>Notifications</span>
                {unreadCount > 0 && <span className="topbar__notif-count">{unreadCount} new</span>}
              </div>
              <div className="topbar__notif-list">
                {MOCK_NOTIFICATIONS.map(n => (
                  <div key={n.id} className={`topbar__notif-item${!n.read ? ' topbar__notif-item--unread' : ''}`}>
                    <div className="topbar__notif-dot" />
                    <div>
                      <div className="topbar__notif-msg">{n.message}</div>
                      <div className="topbar__notif-time">{n.time}</div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="topbar__notif-footer">Mark all as read</button>
            </div>
          )}
        </div>

        {/* Avatar */}
        <div className="topbar__avatar" style={{ background: MOCK_USER.avatarBg }} title={MOCK_USER.name}>
          {MOCK_USER.initials}
        </div>
      </div>
    </header>
  )
}
