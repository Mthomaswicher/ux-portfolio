import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'

const projects = [
  {
    id: '01',
    name: 'DevNav Hub',
    company: 'Capital One',
    year: '2025',
    desc: 'Led the migration strategy for Capital One\'s developer navigation platform, transforming a fragmented tool ecosystem into a unified hub that developers actually wanted to use.',
    tags: ['Navigation Design', 'Information Architecture', 'Developer Tools'],
    outcome: '25% → 75% adoption',
    color: '#1A1A2E',
    accent: '#4D79FF',
    letter: 'DN',
  },
  {
    id: '02',
    name: 'Copilot Agent Research',
    company: 'Capital One',
    year: '2025',
    desc: 'Directed end-to-end user research for GitHub Copilot\'s Agent Mode, synthesizing findings that directly influenced executive decisions and unlocked General Availability.',
    tags: ['User Research', 'AI Tools', 'Executive Presentations'],
    outcome: 'Executive GA approval',
    color: '#0A2218',
    accent: '#3DBA7A',
    letter: 'AI',
  },
  {
    id: '03',
    name: 'Banking Onboarding',
    company: 'Oportun',
    year: '2022',
    desc: 'Redesigned the entire banking, savings, and investing onboarding flow for a fintech serving underbanked communities, leveraging rigorous A/B testing to drive measurable retention.',
    tags: ['Fintech', 'Onboarding', 'A/B Testing'],
    outcome: '20% retention increase',
    color: '#1E1208',
    accent: '#F5A623',
    letter: 'OB',
  },
  {
    id: '04',
    name: 'Voice of Engineer',
    company: 'Capital One',
    year: '2024',
    desc: 'Designed a sophisticated survey data visualization system that gave engineering leadership actionable insight into team sentiment and productivity across 12,000+ associates.',
    tags: ['Data Visualization', 'Survey Design', 'Analytics'],
    outcome: '12K+ associate insights',
    color: '#1A0D1A',
    accent: '#C478FF',
    letter: 'VE',
  },
  {
    id: '05',
    name: 'Policy Tracker',
    company: 'Berkeley Research Group',
    year: '2017',
    desc: 'Built a legislative policy tracking platform from the ground up, designing complex data flows into an intuitive experience that kept policy professionals engaged and returning.',
    tags: ['Enterprise SaaS', 'Data Visualization', 'Policy'],
    outcome: '+13% login frequency',
    color: '#0D0D0D',
    accent: '#E8E8E8',
    letter: 'PT',
  },
]

function ProjectItem({ project, index }) {
  const [hovered, setHovered] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.li
      ref={ref}
      className="project-item"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="project-item-inner">
        <span className="project-num">{project.id}</span>

        <div className="project-info">
          <span className="project-name">{project.name}</span>

          <AnimatePresence>
            {hovered && (
              <motion.p
                className="project-desc"
                initial={{ opacity: 0, height: 0, y: -6 }}
                animate={{ opacity: 1, height: 'auto', y: 0 }}
                exit={{ opacity: 0, height: 0, y: -6 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                {project.desc}
              </motion.p>
            )}
          </AnimatePresence>

          <div className="project-tags">
            {project.tags.map((tag) => (
              <span key={tag} className="project-tag">{tag}</span>
            ))}
          </div>
        </div>

        <div className="project-right">
          <span className="project-year">{project.company} · {project.year}</span>

          <motion.div
            className="project-preview"
            animate={hovered ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.9, y: 8 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className="project-thumb"
              style={{ background: project.color }}
            >
              <span style={{ color: project.accent, fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>
                {project.letter}
              </span>
            </div>
          </motion.div>

          <motion.div
            className="project-arrow"
            animate={hovered ? { rotate: 45, backgroundColor: 'var(--accent)', color: 'white', borderColor: 'var(--accent)' } : { rotate: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M1 13L13 1M13 1H4M13 1V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.div>
        </div>
      </div>

      {/* Animated outcome badge on hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'absolute',
              right: 56,
              bottom: 16,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '4px 12px',
              background: 'rgba(232, 71, 42, 0.08)',
              borderRadius: 100,
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
            }}
          >
            <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
              <circle cx="4" cy="4" r="3" fill="var(--accent)" />
            </svg>
            {project.outcome}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  )
}

export default function Work() {
  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true })

  return (
    <section id="work" className="section work-section">
      <div className="section-header" ref={headerRef}>
        <div>
          <motion.div
            className="section-label"
            initial={{ opacity: 0, x: -16 }}
            animate={headerInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            Selected Work
          </motion.div>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            Things I've Shipped
          </motion.h2>
        </div>
        <motion.span
          className="section-count"
          initial={{ opacity: 0 }}
          animate={headerInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {projects.length} projects
        </motion.span>
      </div>

      <ul className="project-list">
        {projects.map((project, i) => (
          <ProjectItem key={project.id} project={project} index={i} />
        ))}
      </ul>
    </section>
  )
}
