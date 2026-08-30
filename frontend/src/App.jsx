import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Benefits from './components/Benefits'
import SuitableSurfaces from './components/SuitableSurfaces'
import WorkProcess from './components/WorkProcess'
import Portfolio from './components/Portfolio'
import ServiceCTA from './components/ServiceCTA'
import Footer from './components/Footer'
import { initLanguage } from './i18n/index.js'

// Initialize language on app load
initLanguage();

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Benefits />
      <SuitableSurfaces />
      <WorkProcess />
      <Portfolio />
      <ServiceCTA />
      <Footer />
    </div>
  )
}

export default App
