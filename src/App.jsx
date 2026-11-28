
import { useEffect } from 'react'

import Navbar from './components/common/Navbar'
import AboutSection from './components/home/AboutSection'
import ContactSection from './components/home/ContactSection'
import HeroSection from './components/home/HeroSection'
import Footer from './components/common/Footer'
import ContactModal from './components/common/ContactModal'
import WhatWeOffer from './components/home/WhatWeOffer'
import ManufacturingProcess from './components/home/ManufacturingProcess'
import Pharmaceutical from './components/home/industries/Pharmaceutical'
import PlasticWoven from './components/home/industries/PlasticWoven'
import SpmAutomation from './components/home/industries/SpmAutomation'
import TextileMachinery from './components/home/industries/TextileMachinery'

function App() {
  useEffect(() => {
    if (window.location.pathname === '/' && window.location.hash) {
      const id = window.location.hash.slice(1)
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      })
    }
  }, [])

  const routes = {
    '/industries/pharmaceutical': Pharmaceutical,
    '/industries/plastic-woven': PlasticWoven,
    '/industries/spm-automation': SpmAutomation,
    '/industries/textile': TextileMachinery,
  }

  const IndustryPage = routes[window.location.pathname]

  if (IndustryPage) {
    return (
      <>
        <IndustryPage />
        <ContactModal />
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <WhatWeOffer />
        <ManufacturingProcess />
        <AboutSection />
        <ContactSection />
      </main>
      <ContactModal />
      <Footer />
    </>
  )
}

export default App
