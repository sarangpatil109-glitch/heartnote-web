import React from 'react'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import SectionLabel from '../ui/SectionLabel'
import FAQItem from './FAQItem'
import './FAQ.css'

const FAQS = [
  {
    question: 'Do I need any design or technical skills?',
    answer: 'None at all. HeartNote is built so anyone can create something beautiful. Pick a template, add your content, and publish — it takes less than 10 minutes. Our AI even helps with the writing if you get stuck.',
  },
  {
    question: 'How long does my HeartNote stay online?',
    answer: 'Free HeartNotes stay live for 30 days. Premium HeartNotes are permanent and will stay online as long as your subscription is active. Ultimate plan HeartNotes are kept forever, even if you cancel.',
  },
  {
    question: 'Can I share it privately so only one person can see it?',
    answer: 'Yes. Every HeartNote can be set to private with a password, or shared only via a specific link. You control exactly who sees it. No one can stumble upon it accidentally.',
  },
  {
    question: 'Can I add music from Spotify or YouTube?',
    answer: 'On Premium and Ultimate plans, yes. You can add any song from YouTube, and we\'re rolling out Spotify support soon. The music plays automatically when your recipient opens the page — your song, their moment.',
  },
  {
    question: 'What if I\'m not happy with my HeartNote after publishing?',
    answer: 'You can edit your HeartNote at any time, even after publishing. Change the text, swap photos, update the music — the link stays the same. Your recipient can always revisit and see the latest version.',
  },
  {
    question: 'Is HeartNote available in my language?',
    answer: 'The platform interface is in English, but your HeartNote itself can be written in any language. Many of our users create HeartNotes in Hindi, Tamil, French, Spanish, Arabic, and dozens of other languages.',
  },
  {
    question: 'Can I download my HeartNote or print it?',
    answer: 'You can download a PDF version of your HeartNote on Premium and Ultimate plans. Many people also print the QR code and include it inside a physical card or frame it as part of the gift.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit and debit cards, UPI, net banking, and popular wallets including PhonePe, Paytm, and Google Pay. All payments are secured and processed via Razorpay.',
  },
]

export default function FAQ() {
  const sectionRef = useScrollAnimation()

  return (
    <section className="faq section-pad" id="faq" ref={sectionRef}>
      <div className="container">
        <div className="faq__layout">
          <div className="faq__left reveal">
            <SectionLabel>FAQ</SectionLabel>
            <h2 className="display-lg faq__title">
              Questions we<br />
              get a <em className="gradient-text">lot</em>
            </h2>
            <p className="faq__desc">
              Still have something on your mind? Reach us at{' '}
              <a href="mailto:hello@heartnote.in" className="faq__email">hello@heartnote.in</a>
            </p>
          </div>

          <div className="faq__items">
            {FAQS.map((faq, i) => (
              <div key={i} className="reveal" style={{ transitionDelay: `${i * 0.06}s` }}>
                <FAQItem question={faq.question} answer={faq.answer} index={i} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
