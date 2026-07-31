import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'
import { littleThings } from '../data/config'

// A playful cloud of slightly-rotated chips that straighten on hover.
export default function LittleThings() {
  return (
    <section id="little" className="section bg-peach">
      <div className="container">
        <SectionHeader label="the small stuff" title="It's the little things." center />

        <div className="little-cloud">
          {littleThings.map((thing, i) => {
            // gentle deterministic tilt so it looks handmade, not random noise
            const tilt = ((i * 37) % 9) - 4
            return (
              <motion.span
                key={i}
                className="little-chip"
                style={{ transform: `rotate(${tilt}deg)` }}
                initial={{ opacity: 0, y: 18, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
                data-cursor="hover"
              >
                {thing}
              </motion.span>
            )
          })}
        </div>
      </div>
    </section>
  )
}
