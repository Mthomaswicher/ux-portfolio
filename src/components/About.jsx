import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'

const skills = [
  'Product Design', 'User Research', 'Design Systems',
  'UX Strategy', 'Data Visualization', 'Interaction Design',
  'Prototyping', 'A/B Testing', 'Fintech', 'SaaS',
  'Information Architecture', 'Design Leadership',
]

function AnimatedStat({ target, suffix = '', label, delay = 0 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  useEffect(() => {
    if (!inView) return
    let frame
    const start = performance.now()
    const duration = 1600
    const animate = (now) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 4)
      setCount(Math.round(eased * target))
      if (p < 1) frame = requestAnimationFrame(animate)
    }
    const timeout = setTimeout(() => {
      frame = requestAnimationFrame(animate)
    }, delay)
    return () => { cancelAnimationFrame(frame); clearTimeout(timeout) }
  }, [inView, target, delay])

  return (
    <motion.div
      ref={ref}
      className="stat-card"
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: delay / 1000 + 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="stat-num">
        {count}<span>{suffix}</span>
      </div>
      <div className="stat-label">{label}</div>
    </motion.div>
  )
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const skillsRef = useRef(null)
  const skillsInView = useInView(skillsRef, { once: true, margin: '-40px' })

  return (
    <section id="about" className="section about-section">
      <div className="section-header" ref={ref}>
        <div>
          <motion.div
            className="section-label"
            initial={{ opacity: 0, x: -16 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            About
          </motion.div>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            The Story So Far
          </motion.h2>
        </div>
      </div>

      <div className="about-grid">
        <motion.div
          className="about-text"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <p>
            I'm Matthew Thomas-Wicher — a Senior Product Designer based in Washington, D.C.
            with over <strong>9 years</strong> helping SaaS and fintech companies ship
            software that's as thoughtful as it is impactful.
          </p>
          <p>
            What sets me apart is my background in <strong>full-stack engineering</strong>.
            It means I think in systems, collaborate fluently with developers, and
            design with the full technical context in mind — not just the happy path.
          </p>
          <p>
            Currently at <strong>Capital One</strong>, I lead design for developer-facing
            tools and AI-powered experiences. Before that, I shaped fintech products at
            Oportun, and built enterprise platforms at Berkeley Research Group.
          </p>
          <p>
            Outside of work: you'll find me behind a Sony A7Rii, smoking meats low and
            slow, or getting into the outdoors. Good food, good light, and good problems
            to solve — that's the vibe.
          </p>
        </motion.div>

        <div className="about-right">
          <div className="about-stats">
            <AnimatedStat target={9} suffix="+" label="Years of experience shipping quality software" delay={0} />
            <AnimatedStat target={5} suffix="" label="Companies across fintech, SaaS & enterprise" delay={100} />
            <AnimatedStat target={12} suffix="K+" label="Engineers & users impacted by design decisions" delay={200} />
            <AnimatedStat target={25} suffix="%" label="Dev velocity increase from design system overhaul" delay={300} />
          </div>

          <motion.div
            ref={skillsRef}
            initial={{ opacity: 0 }}
            animate={skillsInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            <div style={{ marginBottom: 16, fontSize: 11, fontWeight: 500, letterSpacing: '0.10em', textTransform: 'uppercase', color: 'var(--text-2)' }}>
              Core Skills
            </div>
            <div className="skills-list">
              {skills.map((skill, i) => (
                <motion.span
                  key={skill}
                  className="skill-chip"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={skillsInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
