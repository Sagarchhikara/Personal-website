import { AnimatePresence, motion } from 'framer-motion'
import { Heart } from 'lucide-react'

/**
 * Presentational layer of floating hearts.
 * `hearts` is an array of { id, x, drift, rotate, size }.
 * `onDone(id)` is called when a heart finishes so the parent can drop it
 * from state (keeps the DOM tidy — no runaway particles).
 */
export default function FloatingHearts({ hearts, onDone, absolute = true }) {
  return (
    <div className={absolute ? '' : 'hearts-overlay'} aria-hidden="true">
      <AnimatePresence>
        {hearts.map((h) => (
          <motion.span
            key={h.id}
            className="float-heart"
            style={{ left: h.x, bottom: 0 }}
            initial={{ opacity: 0, y: 0, scale: 0.5, rotate: 0 }}
            animate={{ opacity: [0, 1, 1, 0], y: -160 - h.drift, scale: 1, rotate: h.rotate }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2.2, ease: 'easeOut' }}
            onAnimationComplete={() => onDone(h.id)}
          >
            <Heart size={h.size} fill="currentColor" />
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  )
}

// Helper to build a small burst of heart descriptors around an x position.
let heartSeq = 0
export function makeHearts(count = 4, centerX = '50%') {
  return Array.from({ length: count }, () => ({
    id: ++heartSeq,
    x: `calc(${centerX} + ${Math.round((Math.random() - 0.5) * 120)}px)`,
    drift: Math.round(Math.random() * 80),
    rotate: Math.round((Math.random() - 0.5) * 60),
    size: 14 + Math.round(Math.random() * 14),
  }))
}
