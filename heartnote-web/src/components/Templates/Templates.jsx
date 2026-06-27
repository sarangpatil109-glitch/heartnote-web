import React, { useState } from 'react'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import SectionLabel from '../ui/SectionLabel'
import TemplateCard from './TemplateCard'
import Button from '../ui/Button'
import './Templates.css'

const CATEGORIES = ['All', 'Birthday', 'Anniversary', 'Proposal', 'Wedding', 'Sorry', 'Thank You', 'Friendship', 'Love', 'Festival']

const TEMPLATES = [
  {
    id: 1, name: 'Midnight Bloom', category: 'Birthday', emoji: '🎂',
    accent: '#c9a96e', accent2: '#c9645a',
    tags: ['Elegant', 'Dark'], tilt: -2,
  },
  {
    id: 2, name: 'Golden Years', category: 'Anniversary', emoji: '💍',
    accent: '#c9a96e', accent2: '#e8d5a3',
    tags: ['Romantic', 'Warm'], tilt: 1.5,
  },
  {
    id: 3, name: 'On One Knee', category: 'Proposal', emoji: '💌',
    accent: '#c9645a', accent2: '#e88a82',
    tags: ['Bold', 'Cinematic'], tilt: -1,
  },
  {
    id: 4, name: 'Ever After', category: 'Wedding', emoji: '🌸',
    accent: '#e8c4b8', accent2: '#c9a96e',
    tags: ['Soft', 'Floral'], tilt: 2,
  },
  {
    id: 5, name: 'From the Heart', category: 'Sorry', emoji: '🕊️',
    accent: '#8b7ab5', accent2: '#b5a8d4',
    tags: ['Gentle', 'Sincere'], tilt: -2.5,
  },
  {
    id: 6, name: 'With Gratitude', category: 'Thank You', emoji: '🌹',
    accent: '#5a9bc9', accent2: '#82b9e8',
    tags: ['Warm', 'Heartfelt'], tilt: 1,
  },
  {
    id: 7, name: 'Best of Times', category: 'Friendship', emoji: '✨',
    accent: '#c9a96e', accent2: '#5a9bc9',
    tags: ['Playful', 'Bright'], tilt: -1.5,
  },
  {
    id: 8, name: 'Festival Lights', category: 'Festival', emoji: '🪔',
    accent: '#e8a840', accent2: '#c9645a',
    tags: ['Vibrant', 'Festive'], tilt: 2.5,
  },
  {
    id: 9, name: 'Always You', category: 'Love', emoji: '💗',
    accent: '#c9645a', accent2: '#c9a96e',
    tags: ['Intimate', 'Pure'], tilt: -1,
  },
]

export default function Templates() {
  const [activeCategory, setActiveCategory] = useState('All')
  const sectionRef = useScrollAnimation(0.05)

  const filtered = activeCategory === 'All'
    ? TEMPLATES
    : TEMPLATES.filter(t => t.category === activeCategory)

  return (
    <section className="templates section-pad" id="templates" ref={sectionRef}>
      <div className="container">
        <div className="templates__header reveal">
          <SectionLabel center>Template Collection</SectionLabel>
          <h2 className="display-lg templates__title">
            A template for<br/>
            <em className="gradient-text">every emotion</em>
          </h2>
          <p className="templates__desc">
            Every template is designed by artists and crafted for a specific feeling.
            Pick one, make it yours in minutes.
          </p>
        </div>

        {/* Category filter */}
        <div className="templates__filters reveal reveal-delay-1">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`templates__filter-btn${activeCategory === cat ? ' templates__filter-btn--active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="templates__grid">
          {filtered.map((template, i) => (
            <div key={template.id} className="reveal" style={{ '--delay': `${i * 0.07}s` }}>
              <TemplateCard template={template} index={i} />
            </div>
          ))}
        </div>

        <div className="templates__cta reveal">
          <Button variant="ghost" size="lg" href="#all-templates">
            View All 40+ Templates
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Button>
        </div>
      </div>
    </section>
  )
}
