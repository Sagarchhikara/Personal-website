import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { reasons } from '../data/reasons'

export default function Reasons() {
  return (
    <section id="reasons" className="section bg-white">
      <div className="container">
        <SectionHeader
          label="just a few"
          title="A few reasons why I love you"
          subtitle="There are more. This is just what fit on the page."
        />

        <div className="reasons-grid">
          {reasons.map((r, i) => {
            const Icon = r.icon
            return (
              <motion.div
                key={r.title}
                className="reason-card"
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
                whileHover={{ y: -6 }}
                data-cursor="hover"
              >
                <span className="r-num">{String(i + 1).padStart(2, '0')}</span>
                <div className="r-icon">
                  <Icon size={22} />
                </div>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
                <Heart className="r-heart" size={16} fill="currentColor" />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
