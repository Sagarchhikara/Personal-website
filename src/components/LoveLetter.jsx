import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'
import { loveLetter } from '../data/config'

export default function LoveLetter() {
  return (
    <section id="letter" className="section bg-blush">
      <div className="container-narrow">
        <SectionHeader label="from me to you" title="A little letter for you" center />

        <motion.article
          className="letter-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          style={{ marginTop: '2.5rem' }}
        >
          {loveLetter.map((para, i) => (
            <motion.p
              key={i}
              className="letter-p"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25 + i * 0.35 }}
            >
              {para}
            </motion.p>
          ))}
        </motion.article>
      </div>
    </section>
  )
}
