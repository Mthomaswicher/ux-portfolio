import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'

const EMAIL = 'hello@mthomaswicher.design'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@._-'

function ScrambleText({ text, active }) {
  const [display, setDisplay] = useState(text)

  useEffect(() => {
    if (!active) {
      setDisplay(text)
      return
    }
    let frame = 0
    const totalFrames = 18
    let raf
    const animate = () => {
      frame++
      const progress = frame / totalFrames
      const resolved = Math.floor(progress * text.length)
      setDisplay(
        text.split('').map((char, i) => {
          if (char === ' ' || char === '@' || char === '.') return char
          if (i < resolved) return char
          return CHARS[Math.floor(Math.random() * CHARS.length)]
        }).join('')
      )
      if (frame < totalFrames) raf = requestAnimationFrame(animate)
      else setDisplay(text)
    }
    raf = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(raf)
  }, [active, text])

  return <>{display}</>
}

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [emailHovered, setEmailHovered] = useState(false)

  const lineVariant = {
    hidden: { y: '110%' },
    show: (i) => ({
      y: 0,
      transition: { duration: 0.85, delay: i * 0.14, ease: [0.16, 1, 0.3, 1] },
    }),
  }

  return (
    <section id="contact" className="contact-section">
      <div ref={ref}>
        <motion.div
          className="contact-label"
          initial={{ opacity: 0, x: -16 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          Get in Touch
        </motion.div>

        <div style={{ overflow: 'hidden' }}>
          <motion.h2
            className="contact-heading"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            {['Let\'s build', 'something', <em key="w">wonderful.</em>].map((line, i) => (
              <div key={i} style={{ overflow: 'hidden', display: 'block' }}>
                <motion.span
                  style={{ display: 'block' }}
                  custom={i}
                  variants={lineVariant}
                  initial="hidden"
                  animate={inView ? 'show' : 'hidden'}
                >
                  {line}
                </motion.span>
              </div>
            ))}
          </motion.h2>
        </div>

        <motion.div
          className="contact-email-wrap"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <a
            href={`mailto:${EMAIL}`}
            className="contact-email"
            onMouseEnter={() => setEmailHovered(true)}
            onMouseLeave={() => setEmailHovered(false)}
          >
            <ScrambleText text={EMAIL} active={emailHovered} />
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M2 18L18 2M18 2H6M18 2V14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </motion.div>

        <motion.div
          className="contact-socials"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <a
            href="https://linkedin.com/in/mthomaswicher"
            className="social-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
            LinkedIn
          </a>
          <a
            href="https://mthomaswicher.design"
            className="social-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
            </svg>
            Portfolio
          </a>
          <a
            href="https://dribbble.com/mthomaswicher"
            className="social-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 6.628 5.374 12 12 12 6.629 0 12-5.372 12-12 0-6.627-5.371-12-12-12zm7.977 5.564c1.301 1.607 2.088 3.63 2.107 5.834-1.756-.35-3.496-.538-5.246-.562-.277-.692-.571-1.376-.882-2.047 2.115-.893 3.636-2.058 4.021-3.225zM12 2.048c2.33 0 4.467.815 6.152 2.162-.33 1.038-1.679 2.091-3.634 2.905-1.046-1.912-2.182-3.535-3.317-4.754.264-.207.527-.313.799-.313zM8.573 2.713c1.173 1.19 2.352 2.82 3.43 4.753-2.37.62-4.901.939-7.488.928.617-2.337 2.076-4.302 4.058-5.681zm-5.516 9.274c0-.11.003-.22.007-.329 2.92.012 5.748-.354 8.361-1.065.232.458.454.924.664 1.396-3.18.895-5.99 2.773-7.819 5.31a9.92 9.92 0 0 1-1.213-5.312zm2.23 6.853c1.676-2.464 4.359-4.302 7.436-5.16.735 1.946 1.27 3.958 1.583 6.002-3.063.729-6.159.203-9.019-1.84v-.002zm10.826 1.375c-.302-1.983-.821-3.937-1.545-5.832 1.629.023 3.261.199 4.875.524-.447 2.193-1.75 4.055-3.33 5.308z"/>
            </svg>
            Dribbble
          </a>
        </motion.div>
      </div>
    </section>
  )
}
