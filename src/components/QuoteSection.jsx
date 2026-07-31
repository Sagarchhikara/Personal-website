import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { quoteLines } from '../data/config'

// Typography-only breath between sections. Lines reveal one by one.
export default function QuoteSection() {
  return (
    <section className="quote-section bg-blush">
      <div className="container-narrow">
        {quoteLines.map((line, i) => (
          <motion.p
            key={i}
            className="quote-line"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, delay: i * 0.35, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {line}
          </motion.p>
        ))}
        <motion.div
          className="quote-heart"
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: quoteLines.length * 0.35 }}
        >
          <Heart size={22} fill="currentColor" />
        </motion.div>
      </div>
    </section>
  )
}
