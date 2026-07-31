import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, X } from 'lucide-react'
import { secretMessage } from '../data/config'

/**
 * A quiet little "made with ♡" line. The heart is the secret trigger —
 * not obvious, but there for whoever looks closely.
 */
export default function SecretMessage() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div style={{ textAlign: 'center', padding: '2.5rem 1rem', color: 'var(--muted)', fontSize: '0.9rem', letterSpacing: '0.04em' }}>
      <span>
        made with{' '}
        <button
          className="secret-heart"
          onClick={() => setOpen(true)}
          aria-label="A little secret"
          data-cursor="hover"
          style={{ padding: 0 }}
        >
          <Heart size={15} fill="currentColor" />
        </button>{' '}
        just for you
      </span>

      <AnimatePresence>
        {open && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={secretMessage.title}
          >
            <motion.div
              className="modal-card"
              style={{ display: 'block', maxWidth: 520, textAlign: 'center', padding: 'clamp(2rem, 6vw, 3.2rem)' }}
              initial={{ opacity: 0, scale: 0.8, rotate: -3, y: 20 }}
              animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 10 }}
              transition={{ type: 'spring', stiffness: 140, damping: 16 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setOpen(false)} aria-label="Close" data-cursor="hover">
                <X size={20} />
              </button>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 12 }}
                style={{ color: 'var(--rose)', marginBottom: '1rem' }}
              >
                <Heart size={40} fill="currentColor" />
              </motion.div>
              <h3 className="heading" style={{ fontSize: '1.7rem', marginBottom: '1rem' }}>
                {secretMessage.title}
              </h3>
              <p style={{ fontFamily: 'var(--serif-2)', fontSize: '1.2rem', lineHeight: 1.6, whiteSpace: 'pre-line', color: 'var(--text)' }}>
                {secretMessage.body}
              </p>
              <button className="btn" style={{ marginTop: '1.8rem' }} onClick={() => setOpen(false)} data-cursor="hover">
                {secretMessage.button}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
