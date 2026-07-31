import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'
import ImageWithFallback from './ImageWithFallback'
import MemoryModal from './MemoryModal'
import { memories } from '../data/memories'

export default function Memories() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section id="memories" className="section bg-cream">
      <div className="container">
        <SectionHeader label="our memories" title="My favourite chapter is us." />

        <div className="scrapbook">
          {memories.map((m, i) => (
            <motion.figure
              key={m.id}
              className={`mem-item size-${m.size}`}
              initial={{ opacity: 0, y: 30, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.1 }}
              onClick={() => setOpenIndex(i)}
              role="button"
              tabIndex={0}
              aria-label={`Open memory: ${m.caption}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setOpenIndex(i)
                }
              }}
              data-cursor="hover"
            >
              <div className="mem-photo" style={{ transform: `rotate(${m.rotate}deg)` }}>
                <ImageWithFallback src={m.image} alt={m.caption} />
                <figcaption className="mem-note">{m.note}</figcaption>
              </div>
            </motion.figure>
          ))}
        </div>
      </div>

      <MemoryModal
        memories={memories}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onChange={setOpenIndex}
      />
    </section>
  )
}
