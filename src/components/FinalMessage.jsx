import { useState } from 'react'
import { motion } from 'framer-motion'
import FloatingHearts, { makeHearts } from './FloatingHearts'
import { siteConfig } from '../data/config'

const lines = [
  'Thank you for being you.',
  'Thank you for choosing me.',
  'And thank you for making ordinary days feel like memories.',
]

export default function FinalMessage() {
  const [revealed, setRevealed] = useState(false)
  const [hearts, setHearts] = useState([])

  const oneMore = () => {
    setRevealed(true)
    // a soft, subtle burst across the width — not a screen flood
    setHearts((prev) =>
      prev.length > 30
        ? prev
        : [
            ...prev,
            ...makeHearts(6, '30%'),
            ...makeHearts(6, '55%'),
            ...makeHearts(6, '80%'),
          ]
    )
  }
  const removeHeart = (id) => setHearts((prev) => prev.filter((h) => h.id !== id))

  return (
    <section id="forever" className="section final">
      <FloatingHearts hearts={hearts} onDone={removeHeart} absolute={false} />

      <div className="container-narrow">
        <motion.span
          className="label"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          one last thing...
        </motion.span>

        <div style={{ margin: '2rem 0' }}>
          {lines.map((line, i) => (
            <motion.p
              key={i}
              className="final-line"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, delay: 0.4 + i * 0.7 }}
            >
              {line}
            </motion.p>
          ))}
        </div>

        <motion.h2
          className="final-big"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 1, delay: 0.4 + lines.length * 0.7 }}
        >
          I love you,
          <br />
          <span className="name">{siteConfig.girlfriendName}</span>. ♡
        </motion.h2>

        <motion.p
          className="final-happy"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 + lines.length * 0.7 }}
        >
          Happy Girlfriend&apos;s Day.
        </motion.p>

        <motion.button
          className="btn"
          onClick={oneMore}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.9 + lines.length * 0.7 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.94 }}
          data-cursor="hover"
        >
          One more thing...
        </motion.button>

        {revealed && (
          <motion.p
            className="final-secret-reveal"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            You&apos;re stuck with me now :)
          </motion.p>
        )}
      </div>
    </section>
  )
}
