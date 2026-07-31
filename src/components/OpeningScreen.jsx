import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

// Full-screen intro. Nothing else is revealed until "Open it" is clicked.
export default function OpeningScreen({ onOpen }) {
  return (
    <motion.div
      className="opening"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
    >
      <motion.span
        className="label"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        for someone very special
      </motion.span>

      <motion.h1
        className="heading"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.5 }}
      >
        I made a little something for you.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 1.1 }}
      >
        Take your time with it.
      </motion.p>

      <motion.button
        className="btn"
        onClick={onOpen}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.4 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.94 }}
        data-cursor="hover"
      >
        Open it
        <Heart size={18} fill="currentColor" />
      </motion.button>

      <motion.div
        className="heart-badge softbeat"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.8 }}
      >
        <Heart size={22} fill="currentColor" />
      </motion.div>
    </motion.div>
  )
}
