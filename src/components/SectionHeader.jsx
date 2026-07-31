import { motion } from 'framer-motion'

// Reusable, animated section heading (label + title + optional subtitle).
export default function SectionHeader({ label, title, subtitle, center = false }) {
  return (
    <motion.header
      className={`section-head ${center ? 'center' : ''}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {label && <span className="label">{label}</span>}
      <h2 className="heading">{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </motion.header>
  )
}
