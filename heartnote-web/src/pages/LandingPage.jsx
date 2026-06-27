import React from 'react'
import Hero from '../components/Hero/Hero'
import TrustSection from '../components/TrustSection/TrustSection'
import Templates from '../components/Templates/Templates'
import HowItWorks from '../components/HowItWorks/HowItWorks'
import Features from '../components/Features/Features'
import Pricing from '../components/Pricing/Pricing'
import FAQ from '../components/FAQ/FAQ'
import Footer from '../components/Footer/Footer'

export default function LandingPage() {
  return (
    <main>
      <Hero />
      <TrustSection />
      <Templates />
      <HowItWorks />
      <Features />
      <Pricing />
      <FAQ />
      <Footer />
    </main>
  )
}
