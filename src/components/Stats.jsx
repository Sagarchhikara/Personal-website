import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { stats, siteConfig } from '../data/config'

// Days since we started — used for the auto-counting stat.
function daysTogether() {
  const start = new Date(siteConfig.relationshipStartDate)
  if (isNaN(start)) return 0
  const diff = Date.now() - start.getTime()
  return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)))
}

// A single stat that counts up from 0 when it scrolls into view.
function Stat({ stat }) {
  const target = stat.auto ? daysTogether() : stat.value
  const isNumber = typeof target === 'number'
  const [display, setDisplay] = useState(isNumber ? 0 : target)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  useEffect(() => {
    if (!inView || !isNumber) return
    let raf
    const duration = 1400
    const start = performance.now()
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3) // easeOutCubic
      setDisplay(Math.round(target * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, isNumber, target])

  const shown = isNumber ? display.toLocaleString() : target

  return (
    <motion.div
      ref={ref}
      className="stat"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="stat-value">
        {shown}
        {stat.suffix}
      </div>
      <div className="stat-label">{stat.label}</div>
    </motion.div>
  )
}

export default function Stats() {
  return (
    <section id="numbers" className="section bg-cream">
      <div className="container">
        <div className="section-head center" style={{ marginBottom: 0 }}>
          <span className="label">us in numbers</span>
        </div>
        <div className="stats-grid">
          {stats.map((s, i) => (
            <Stat key={i} stat={s} />
          ))}
        </div>
      </div>
    </section>
  )
}
