import { useEffect, useRef, useState } from 'react'
import { motion, useSpring } from 'framer-motion'

export default function Cursor() {
  const [hovering, setHovering] = useState(false)
  const [clicking, setClicking] = useState(false)
  const [visible, setVisible] = useState(false)

  const rawX = useRef(0)
  const rawY = useRef(0)

  const dotX = useSpring(0, { damping: 40, stiffness: 600, mass: 0.5 })
  const dotY = useSpring(0, { damping: 40, stiffness: 600, mass: 0.5 })
  const ringX = useSpring(0, { damping: 28, stiffness: 200, mass: 0.8 })
  const ringY = useSpring(0, { damping: 28, stiffness: 200, mass: 0.8 })

  useEffect(() => {
    const onMove = (e) => {
      rawX.current = e.clientX
      rawY.current = e.clientY
      dotX.set(e.clientX)
      dotY.set(e.clientY)
      ringX.set(e.clientX)
      ringY.set(e.clientY)
      if (!visible) setVisible(true)
    }

    const onOver = (e) => {
      const el = e.target.closest('a, button, [data-hover]')
      setHovering(!!el)
    }

    const onDown = () => setClicking(true)
    const onUp = () => setClicking(false)
    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    document.documentElement.addEventListener('mouseleave', onLeave)
    document.documentElement.addEventListener('mouseenter', onEnter)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      document.documentElement.removeEventListener('mouseenter', onEnter)
    }
  }, [visible, dotX, dotY, ringX, ringY])

  const dotClasses = [
    'cursor-dot',
    hovering ? 'hovering' : '',
    clicking ? 'clicking' : '',
  ].join(' ')

  const ringClasses = [
    'cursor-ring',
    hovering ? 'hovering' : '',
    clicking ? 'clicking' : '',
  ].join(' ')

  return (
    <motion.div
      style={{ opacity: visible ? 1 : 0, pointerEvents: 'none' }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div className={dotClasses} style={{ x: dotX, y: dotY }} />
      <motion.div className={ringClasses} style={{ x: ringX, y: ringY }} />
    </motion.div>
  )
}
