import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const roles = [
  {
    company: 'Capital One',
    period: 'Feb 2025 – Present',
    role: 'Senior Product Designer',
    current: true,
    highlights: [
      'Led GitHub Copilot Agent Mode research — findings directly enabled executive approval for General Availability across 50,000+ engineers',
      'Directed DevNav Hub migration strategy, growing developer adoption from 25% to 75% within two quarters',
      'Orchestrated release engagement campaign achieving 6,000+ active users with a remarkable 3.6% opt-out rate',
      'Designed Voice of the Engineer survey visualizations, surfacing insights across 12,000+ associates',
    ],
  },
  {
    company: 'Oportun',
    period: 'Oct 2018 – Feb 2025',
    role: 'Product Designer',
    highlights: [
      'Optimized banking, savings, and investing onboarding flows — A/B testing drove a 20% increase in member retention',
      'Created member insights area and personalized dashboards, boosting weekly active members by 15%',
      'Designed complex financial products (credit-builder loans, savings goals) using evidence-based iteration',
    ],
  },
  {
    company: 'Berkeley Research Group',
    period: 'Jun 2013 – Oct 2018',
    role: 'Senior UX/UI Designer',
    highlights: [
      'Launched legislative policy tracker that improved user login frequency by 13% through workflow redesign',
      'Refactored the design library with a 3-tier token system, accelerating front-end development by ~25%',
      'Streamlined critical user flows by integrating ongoing research findings into design decisions',
    ],
  },
  {
    company: 'The Demex Group',
    period: '2016 – 2018',
    role: 'User Experience Engineer',
    highlights: [
      'Solo designer managing both marketing and product design initiatives for a climate risk analytics firm',
      'Established design standards and component documentation, reducing UI inconsistencies by 30%',
    ],
  },
]

function ExpItem({ role, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      className="exp-item"
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="exp-left">
        <div className="exp-company">{role.company}</div>
        <div className="exp-period">{role.period}</div>
        {role.current && (
          <div className="exp-badge">
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block' }} />
            Current
          </div>
        )}
      </div>
      <div className="exp-right">
        <div className="exp-role">{role.role}</div>
        <ul className="exp-highlights">
          {role.highlights.map((h, i) => (
            <motion.li
              key={i}
              className="exp-highlight"
              initial={{ opacity: 0, x: -10 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 + i * 0.06 + 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              {h}
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="experience" className="section experience-section">
      <div className="section-header" ref={ref}>
        <div>
          <motion.div
            className="section-label"
            initial={{ opacity: 0, x: -16 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            Experience
          </motion.div>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            Where I've Been
          </motion.h2>
        </div>
      </div>

      <div className="exp-list">
        {roles.map((role, i) => (
          <ExpItem key={role.company} role={role} index={i} />
        ))}
      </div>
    </section>
  )
}
