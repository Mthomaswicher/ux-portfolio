import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.5 },
  },
}

const lineVariant = {
  hidden: { y: '110%' },
  show: {
    y: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
}

function AnimatedStat({ target, suffix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true) },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [started])

  useEffect(() => {
    if (!started) return
    let frame
    const start = performance.now()
    const duration = 1800
    const animate = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * target))
      if (progress < 1) frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [started, target])

  return <span ref={ref}>{count}{suffix}</span>
}

export default function Hero() {
  const ref = useRef(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 })
  const rotateX = useTransform(springY, [-300, 300], [3, -3])
  const rotateY = useTransform(springX, [-400, 400], [-4, 4])

  const onMouseMove = (e) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    mouseX.set(e.clientX - rect.left - rect.width / 2)
    mouseY.set(e.clientY - rect.top - rect.height / 2)
  }

  const onMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <section id="hero" className="hero" ref={ref} onMouseMove={onMouseMove} onMouseLeave={onMouseLeave}>
      <motion.div
        style={{
          perspective: '1200px',
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
      >
        <motion.div
          className="hero-eyebrow"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="hero-eyebrow-dot" />
          Available for new opportunities
        </motion.div>

        <motion.h1
          className="hero-title"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <div className="line">
            <motion.span variants={lineVariant} style={{ display: 'block' }}>
              Senior Product
            </motion.span>
          </div>
          <div className="line">
            <motion.span variants={lineVariant} style={{ display: 'block' }}>
              <em>Designer</em> &amp;
            </motion.span>
          </div>
          <div className="line">
            <motion.span variants={lineVariant} style={{ display: 'block' }}>
              Strategist.
            </motion.span>
          </div>
        </motion.h1>

        <motion.p
          className="hero-subtitle"
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 1.1 }}
        >
          Matthew Thomas-Wicher — 9+ years shaping SaaS and fintech products
          at Capital One, Oportun, and beyond. Engineering background meets
          human-centered design.
        </motion.p>

        <motion.div
          className="hero-actions"
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 1.3 }}
        >
          <a
            href="#work"
            className="btn-primary"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            <span>View Work</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M1 13L13 1M13 1H4M13 1V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="/resume" className="btn-outline">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M7 1v8M3.5 5.5L7 9l3.5-3.5M2 11h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Download Resume
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
      >
        <span className="hero-scroll-line" />
        Scroll
      </motion.div>

      <motion.div
        className="hero-stats"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="hero-stat">
          <div className="hero-stat-num">
            <AnimatedStat target={9} suffix="+" />
          </div>
          <div className="hero-stat-label">Years Experience</div>
        </div>
        <div className="hero-stat">
          <div className="hero-stat-num">
            <AnimatedStat target={5} />
          </div>
          <div className="hero-stat-label">Companies</div>
        </div>
        <div className="hero-stat">
          <div className="hero-stat-num">
            <AnimatedStat target={12} suffix="K+" />
          </div>
          <div className="hero-stat-label">Users Reached</div>
        </div>
      </motion.div>
    </section>
  )
}
