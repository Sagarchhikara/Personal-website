import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import FloatingHearts, { makeHearts } from './FloatingHearts'

// "Press for love" — each click sends a few hearts drifting upward.
export default function HeartButton() {
  const [hearts, setHearts] = useState([])

  const press = () => {
    // cap the total on screen so we never flood / drop frames
    setHearts((prev) => (prev.length > 24 ? prev : [...prev, ...makeHearts(4, '50%')]))
  }

  const removeHeart = (id) => setHearts((prev) => prev.filter((h) => h.id !== id))

  return (
    <div className="heart-button-wrap">
      <FloatingHearts hearts={hearts} onDone={removeHeart} />
      <motion.button
        className="btn"
        onClick={press}
        whileTap={{ scale: 0.92 }}
        whileHover={{ scale: 1.04 }}
        data-cursor="hover"
      >
        Press for love
        <Heart size={18} fill="currentColor" />
      </motion.button>
    </div>
  )
}
