import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'motion/react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Page from './components/Page'
import Home from './components/Home'
import About from './components/About'
import Admissions from './components/Admissions'
import Gallery from './components/Gallery'
import Contact from './components/Contact'

// The nav and footer stay put while the page between them changes, so the
// active-page marker can slide along the nav and the curtain can play.
// reducedMotion="user" makes every Motion animation respect the visitor's
// reduced-motion setting.
function App() {
  const location = useLocation()
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
        <Page key={location.pathname}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/admission" element={<Admissions />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Page>
      </AnimatePresence>
      <Footer />
    </MotionConfig>
  )
}

export default App
