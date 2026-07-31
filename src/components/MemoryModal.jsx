import { useEffect, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import ImageWithFallback from './ImageWithFallback'

export default function MemoryModal({ memories, index, onClose, onChange }) {
  const isOpen = index !== null
  const memory = isOpen ? memories[index] : null

  const goPrev = useCallback(
    () => onChange((index - 1 + memories.length) % memories.length),
    [index, memories.length, onChange]
  )
  const goNext = useCallback(
    () => onChange((index + 1) % memories.length),
    [index, memories.length, onChange]
  )

  // Keyboard: Escape closes, arrows navigate.
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft') goPrev()
      else if (e.key === 'ArrowRight') goNext()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose, goPrev, goNext])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={memory.caption}
        >
          <motion.div
            className="modal-card"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="modal-close" onClick={onClose} aria-label="Close" data-cursor="hover">
              <X size={20} />
            </button>
            <button className="modal-nav prev" onClick={goPrev} aria-label="Previous memory" data-cursor="hover">
              <ChevronLeft size={22} />
            </button>
            <button className="modal-nav next" onClick={goNext} aria-label="Next memory" data-cursor="hover">
              <ChevronRight size={22} />
            </button>

            <div className="modal-img">
              <ImageWithFallback src={memory.image} alt={memory.caption} loading="eager" />
            </div>
            <div className="modal-body">
              <span className="m-date">{memory.date}</span>
              <span className="m-loc">{memory.location}</span>
              <h3>{memory.caption}</h3>
              <p>{memory.description}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
