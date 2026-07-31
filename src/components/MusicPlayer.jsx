import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Music, VolumeX } from 'lucide-react'
import { siteConfig } from '../data/config'

/**
 * Floating music toggle. The <audio> element is created once and never
 * torn down on rerender, so the song keeps its position. Playback only
 * begins after the user has opened the site (started=true) — never autoplay.
 * If the mp3 is missing, everything stays silent without throwing.
 */
export default function MusicPlayer({ started }) {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [available, setAvailable] = useState(true)

  // Create the audio element exactly once.
  useEffect(() => {
    const audio = new Audio(siteConfig.musicPath)
    audio.loop = true
    audio.volume = siteConfig.musicVolume
    audio.addEventListener('error', () => setAvailable(false))
    audioRef.current = audio
    return () => {
      audio.pause()
      audioRef.current = null
    }
  }, [])

  // Gently try to start once the user has opened the gift.
  useEffect(() => {
    if (!started || !audioRef.current) return
    audioRef.current
      .play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false)) // browser blocked it; user can tap the button
  }, [started])

  const toggle = () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      audio.play().then(() => setPlaying(true)).catch(() => {})
    }
  }

  if (!available || !started) return null

  return (
    <motion.button
      className="music-btn"
      onClick={toggle}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.6, duration: 0.5 }}
      aria-label={playing ? 'Pause music' : 'Play music'}
      aria-pressed={playing}
      data-cursor="hover"
    >
      <motion.span
        animate={playing ? { rotate: 360 } : { rotate: 0 }}
        transition={playing ? { repeat: Infinity, duration: 6, ease: 'linear' } : { duration: 0.3 }}
        style={{ display: 'flex' }}
      >
        {playing ? <Music size={20} /> : <VolumeX size={20} />}
      </motion.span>
    </motion.button>
  )
}
