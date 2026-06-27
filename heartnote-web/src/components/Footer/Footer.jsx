import React, { useState } from 'react'
import Button from '../ui/Button'
import './Footer.css'

const FOOTER_LINKS = [
  {
    heading: 'Product',
    links: [
      { label: 'Templates', href: '#templates' },
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'AI Writing', href: '#features' },
      { label: 'QR Sharing', href: '#features' },
    ],
  },
  {
    heading: 'Occasions',
    links: [
      { label: 'Birthdays', href: '#templates' },
      { label: 'Anniversaries', href: '#templates' },
      { label: 'Proposals', href: '#templates' },
      { label: 'Weddings', href: '#templates' },
      { label: 'Festivals', href: '#templates' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Us', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Press Kit', href: '#' },
      { label: 'Contact', href: 'mailto:hello@heartnote.in' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Refund Policy', href: '#' },
      { label: 'Cookie Policy', href: '#' },
    ],
  },
]

const SOCIALS = [
  {
    name: 'Instagram',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="2" width="20" height="20" rx="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: 'Twitter / X',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.41 19.1C5.12 19.56 12 19.56 12 19.56s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.43z"/>
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
        <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
      </svg>
    ),
  },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email) setSubscribed(true)
  }

  return (
    <footer className="footer">
      {/* CTA Banner */}
      <div className="footer__cta-banner">
        <div className="container footer__cta-inner">
          <div className="footer__cta-text">
            <h2 className="display-md footer__cta-title">
              Ready to say it with<br />
              <em className="gradient-text">something they'll keep forever?</em>
            </h2>
            <p className="footer__cta-desc">
              Create your first HeartNote in minutes. Free to start.
            </p>
          </div>
          <div className="footer__cta-actions">
            <Button variant="primary" size="lg" href="#get-started">
              Create Your HeartNote
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Button>
            <span className="footer__cta-note">No credit card required</span>
          </div>
        </div>
      </div>

      <div className="footer__main">
        <div className="container">
          <div className="footer__top">
            {/* Brand + Newsletter */}
            <div className="footer__brand">
              <div className="footer__logo">
                <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                  <defs>
                    <linearGradient id="footerLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#c9a96e"/>
                      <stop offset="100%" stopColor="#c9645a"/>
                    </linearGradient>
                  </defs>
                  <path d="M16 28s-12-8-12-16a8 8 0 0 1 12-6.93A8 8 0 0 1 28 12c0 8-12 16-12 16z" fill="url(#footerLogoGrad)"/>
                </svg>
                <span className="footer__logo-text">HeartNote</span>
              </div>
              <p className="footer__tagline">
                Personalised websites for every emotion. Turn your feelings into something beautiful that lasts.
              </p>

              {/* Newsletter */}
              <div className="footer__newsletter">
                <div className="footer__newsletter-label">Get inspiration & updates</div>
                {subscribed ? (
                  <div className="footer__newsletter-success">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    You're in! Welcome to HeartNote.
                  </div>
                ) : (
                  <form className="footer__newsletter-form" onSubmit={handleSubscribe}>
                    <input
                      type="email"
                      className="footer__newsletter-input"
                      placeholder="your@email.com"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      required
                    />
                    <button type="submit" className="footer__newsletter-btn">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                      </svg>
                    </button>
                  </form>
                )}
              </div>

              {/* Socials */}
              <div className="footer__socials">
                {SOCIALS.map(s => (
                  <a key={s.name} href={s.href} className="footer__social" aria-label={s.name}>
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="footer__links-grid">
              {FOOTER_LINKS.map(col => (
                <div key={col.heading} className="footer__links-col">
                  <div className="footer__links-heading">{col.heading}</div>
                  <ul className="footer__links-list">
                    {col.links.map(link => (
                      <li key={link.label}>
                        <a href={link.href} className="footer__link">{link.label}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom bar */}
          <div className="footer__bottom">
            <span className="footer__copy">
              © {new Date().getFullYear()} HeartNote Technologies Pvt. Ltd. Made with 💗 in India.
            </span>
            <div className="footer__bottom-links">
              <a href="#" className="footer__link">Privacy</a>
              <a href="#" className="footer__link">Terms</a>
              <a href="#" className="footer__link">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
