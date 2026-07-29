import Backdrop from '../components/Backdrop'
import Header from '../components/Header'
import Hero from '../components/Hero'
// import Capabilities from '../components/Capabilities' // hidden for now, keep content/component intact
import HowItWorks from '../components/HowItWorks'
import Architecture from '../components/Architecture'
import Assets from '../components/Assets'
// import Comparison from '../components/Comparison' // hidden for now, keep content/component intact
// import UseCases from '../components/UseCases' // hidden for now, keep content/component intact
// import Sdk from '../components/Sdk' // hidden for now, keep content/component intact
import CTA from '../components/CTA'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Backdrop />
      <Header />
      <main className="relative z-10">
        <Hero />
        {/* <Capabilities /> hidden for now */}
        <HowItWorks />
        <Architecture />
        <Assets />
        {/* <Comparison /> hidden for now */}
        {/* <UseCases /> hidden for now */}
        {/* <Sdk /> hidden for now */}
        <CTA />
      </main>
      <Footer />
    </>
  )
}
