'use client'

import MatrixRain from '../components/MatrixRain'
import CyberpunkBackground from '../components/CyberpunkBackground'
import GridBackground from '../components/GridBackground'
import FixedButtons from '../components/FixedButtons'
import Hero from '../components/Hero'
import HowItWorks from '../components/HowItWorks'
import Comparison from '../components/Comparison'
import UseCases from '../components/UseCases'
import Simplicity from '../components/Simplicity'
import CTA from '../components/CTA'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <GridBackground />
      <MatrixRain />
      <CyberpunkBackground />
      <FixedButtons />

      <div className="relative z-[100]">
        <Hero />
        <HowItWorks />
        <Comparison />
        <UseCases />
        <Simplicity />
        <CTA />
        <Footer />
      </div>
    </main>
  )
}
