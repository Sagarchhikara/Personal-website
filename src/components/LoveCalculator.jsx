import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import SectionHeader from './SectionHeader'
import HeartButton from './HeartButton'

const steps = [
  'More than yesterday.',
  'Still not enough.',
  "Okay this button can't calculate it.",
  'Seriously. Stop clicking 😭',
  'Fine...',
]

export default function LoveCalculator() {
  const [step, setStep] = useState(-1)
  const finished = step >= steps.length

  const click = () => setStep((s) => Math.min(s + 1, steps.length))

  return (
    <section id="howmuch" className="section bg-white">
      <div className="container-narrow calc">
        <SectionHeader label="a small experiment" title="How much do I love you?" center />

        <div className="calc-display">
          <AnimatePresence mode="wait">
            {step === -1 && (
              <motion.span
                key="idle"
                className="calc-text"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                Let&apos;s find out.
              </motion.span>
            )}

            {step >= 0 && !finished && (
              <motion.span
                key={step}
                className="calc-text"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
              >
                {steps[step]}
              </motion.span>
            )}

            {finished && (
              <motion.div
                key="infinity"
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 120, damping: 12 }}
                style={{ textAlign: 'center' }}
              >
                <div className="calc-infinity">∞</div>
                <div className="calc-text" style={{ marginTop: '0.5rem' }}>
                  About this much.
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {!finished && (
          <motion.button
            className="btn"
            onClick={click}
            whileTap={{ scale: 0.94 }}
            whileHover={{ scale: 1.04 }}
            data-cursor="hover"
          >
            {step === -1 ? 'Click to find out' : 'Click again'}
            <Heart size={18} fill="currentColor" />
          </motion.button>
        )}

        {/* A second little interaction lives right below. */}
        {finished && <HeartButton />}
      </div>
    </section>
  )
}
