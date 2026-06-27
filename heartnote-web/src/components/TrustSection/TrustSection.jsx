import React, { useEffect, useRef, useState } from 'react'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import SectionLabel from '../ui/SectionLabel'
import './TrustSection.css'

const STATS = [
  { value: 50000, suffix: '+', label: 'Memories Created' },
  { value: 98, suffix: '%', label: 'Satisfaction Rate' },
  { value: 120, suffix: '+', label: 'Countries Reached' },
  { value: 4.9, suffix: '★', label: 'Average Rating', decimal: true },
]

const REVIEWS = [
  {
    name: 'Priya Sharma',
    location: 'Mumbai, India',
    rating: 5,
    text: 'I made a HeartNote for my husband\'s birthday and he was in tears. The music played automatically and the photos looked like a professional gallery. This is not just a website — it\'s a feeling.',
    occasion: 'Birthday',
    avatar: 'P',
    avatarColor: '#c9a96e',
  },
  {
    name: 'James Okafor',
    location: 'Lagos, Nigeria',
    rating: 5,
    text: 'Proposed to my girlfriend using a HeartNote. I set it up in 20 minutes, added our story, our photos, and the question. She said yes before I could even get on one knee.',
    occasion: 'Proposal',
    avatar: 'J',
    avatarColor: '#c9645a',
  },
  {
    name: 'Sophie Laurent',
    location: 'Paris, France',
    rating: 5,
    text: 'Sent a HeartNote to my best friend for her wedding. She printed the QR code and put it on every table at the reception. All the guests could experience our 10 years of friendship in one beautiful page.',
    occasion: 'Wedding',
    avatar: 'S',
    avatarColor: '#8b7ab5',
  },
  {
    name: 'Carlos Mendes',
    location: 'São Paulo, Brazil',
    rating: 5,
    text: 'My parents\' 30th anniversary. I collected photos from the whole family, added their favourite song, and wrote about their love story. They now share it with everyone they meet.',
    occasion: 'Anniversary',
    avatar: 'C',
    avatarColor: '#5a9bc9',
  },
  {
    name: 'Aiko Tanaka',
    location: 'Tokyo, Japan',
    rating: 5,
    text: 'I used HeartNote to apologise to a friend after a falling out. Words on a text felt cheap. This showed her how seriously I meant it. We\'re closer now than ever.',
    occasion: 'Sorry',
    avatar: 'A',
    avatarColor: '#c9a96e',
  },
]

function Counter({ value, suffix, decimal }) {
  const [display, setDisplay] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started) {
        setStarted(true)
        const duration = 2000
        const steps = 60
        const stepVal = value / steps
        let current = 0
        const timer = setInterval(() => {
          current += stepVal
          if (current >= value) {
            setDisplay(value)
            clearInterval(timer)
          } else {
            setDisplay(decimal ? Math.round(current * 10) / 10 : Math.floor(current))
          }
        }, duration / steps)
      }
    }, { threshold: 0.5 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [value, started, decimal])

  return (
    <span ref={ref} className="stat__value">
      {decimal ? display.toFixed(1) : display.toLocaleString()}{suffix}
    </span>
  )
}

export default function TrustSection() {
  const sectionRef = useScrollAnimation()

  return (
    <section className="trust section-pad" ref={sectionRef}>
      <div className="container">
        {/* Stats row */}
        <div className="trust__stats reveal">
          {STATS.map((stat, i) => (
            <div key={i} className={`stat reveal reveal-delay-${i + 1}`}>
              <Counter value={stat.value} suffix={stat.suffix} decimal={stat.decimal} />
              <span className="stat__label">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Section heading */}
        <div className="trust__header reveal reveal-delay-1">
          <SectionLabel center>Loved Worldwide</SectionLabel>
          <h2 className="display-lg trust__title">
            Every HeartNote tells<br/>
            <em className="gradient-text">a real story</em>
          </h2>
          <p className="trust__desc">
            From proposals in Tokyo to anniversary surprises in Lagos —
            HeartNote moments happen in 120+ countries every day.
          </p>
        </div>

        {/* Reviews marquee */}
        <div className="trust__reviews-wrap">
          <div className="trust__reviews-track">
            {[...REVIEWS, ...REVIEWS].map((review, i) => (
              <div key={i} className="review-card glass">
                <div className="review-card__header">
                  <div className="review-card__avatar" style={{ background: review.avatarColor }}>
                    {review.avatar}
                  </div>
                  <div>
                    <div className="review-card__name">{review.name}</div>
                    <div className="review-card__location">{review.location}</div>
                  </div>
                  <div className="review-card__occasion">{review.occasion}</div>
                </div>
                <div className="review-card__stars">
                  {'★'.repeat(review.rating)}
                </div>
                <p className="review-card__text">"{review.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
