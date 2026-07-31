import { motion } from 'framer-motion'
import { Heart, Star, Sparkles } from 'lucide-react'
import ImageWithFallback from './ImageWithFallback'
import { siteConfig } from '../data/config'

export default function Hero() {
  return (
    <section id="top" className="section hero bg-cream">
      {/* soft background blobs */}
      <div className="blob" style={{ width: 340, height: 340, top: '-6%', right: '-4%', background: 'var(--blush)' }} />
      <div className="blob" style={{ width: 260, height: 260, bottom: '4%', left: '-6%', background: 'var(--peach)' }} />

      {/* tiny decorative scatter */}
      <Star className="scatter twinkle" size={16} style={{ top: '18%', left: '12%' }} />
      <Sparkles className="scatter floaty" size={18} style={{ top: '30%', right: '16%' }} />
      <Heart className="scatter floaty" size={14} fill="currentColor" style={{ bottom: '22%', left: '8%' }} />

      <div className="container hero-grid">
        <div>
          <motion.span
            className="label"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {siteConfig.occasionLabel}
          </motion.span>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
          >
            Happy Girlfriend&apos;s Day,
            <br />
            <span className="name">{siteConfig.girlfriendName}</span> ♡
          </motion.h1>

          <motion.p
            className="hero-sub"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
          >
            {siteConfig.heroMessage}
          </motion.p>
        </div>

        <motion.div
          className="hero-photo"
          initial={{ opacity: 0, y: 30, rotate: 8 }}
          animate={{ opacity: 1, y: 0, rotate: 4 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
          whileHover={{ rotate: 0, scale: 1.02 }}
          data-cursor="hover"
        >
          <div className="photo-frame">
            <ImageWithFallback src="/images/hero.jpeg" alt="A photo of us" loading="eager" />
            <span className="photo-caption">my favourite person :)</span>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#letter"
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        data-cursor="hover"
      >
        <span>scroll for a little surprise</span>
        <span className="bob">↓</span>
      </motion.a>
    </section>
  )
}
