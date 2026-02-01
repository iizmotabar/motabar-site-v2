import React, { Suspense, useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import Services from './sections/Services'
import Tools from './sections/Tools'
import Process from './sections/Process'
import Packages from './sections/Packages'
import Testimonials from './sections/Testimonials'
import FAQ from './sections/FAQ'
import Contact from './sections/Contact'
import Footer from './components/Footer'
import FloatingShapes from './three/FloatingShapes'

function App() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  return (
    <div ref={containerRef} className="relative min-h-screen bg-dark-900 noise-bg">
      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-blue via-accent-purple to-accent-pink z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Background floating shapes */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <Suspense fallback={null}>
          <FloatingShapes />
        </Suspense>
      </div>

      {/* Mesh gradient background */}
      <div className="fixed inset-0 mesh-bg pointer-events-none z-0" />

      {/* Main content */}
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <Services />
          <Tools />
          <Process />
          <Packages />
          <Testimonials />
          <FAQ />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default App
