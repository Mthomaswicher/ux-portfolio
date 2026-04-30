import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Cursor from './components/Cursor'
import ScrollProgress from './components/ScrollProgress'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Work from './components/Work'
import Marquee from './components/Marquee'
import About from './components/About'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'

function Loader({ onDone }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const start = performance.now()
    const duration = 1400
    let raf
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1)
      setCount(Math.round(p * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else setTimeout(onDone, 200)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onDone])

  return (
    <motion.div
      style={{
        position: 'fixed', inset: 0,
        background: '#111111',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9990,
      }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{
          fontFamily: 'Syne, sans-serif',
          fontWeight: 800,
          fontSize: 'clamp(48px, 10vw, 96px)',
          letterSpacing: '-0.03em',
          color: '#F7F4F0',
          lineHeight: 1,
          marginBottom: 24,
        }}
      >
        MTW<span style={{ color: '#E8472A' }}>.</span>
      </motion.div>
      <div
        style={{
          width: 200,
          height: 1,
          background: 'rgba(247,244,240,0.1)',
          borderRadius: 1,
          overflow: 'hidden',
          marginBottom: 16,
        }}
      >
        <motion.div
          style={{
            height: '100%',
            background: '#E8472A',
            transformOrigin: 'left',
          }}
          animate={{ scaleX: count / 100 }}
          transition={{ duration: 0.05, ease: 'linear' }}
        />
      </div>
      <div
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: 12,
          letterSpacing: '0.10em',
          color: 'rgba(247,244,240,0.3)',
        }}
      >
        {count}%
      </div>
    </motion.div>
  )
}

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setIsMobile(window.matchMedia('(max-width: 768px)').matches)
  }, [])

  return (
    <>
      <AnimatePresence mode="wait">
        {!loaded && <Loader key="loader" onDone={() => setLoaded(true)} />}
      </AnimatePresence>

      {!isMobile && <Cursor />}
      <ScrollProgress />

      <AnimatePresence>
        {loaded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Nav />
            <main>
              <Hero />
              <Marquee />
              <Work />
              <About />
              <Experience />
              <Contact />
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
