import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import OpeningScreen from './components/OpeningScreen'
import Hero from './components/Hero'
import LoveLetter from './components/LoveLetter'
import Reasons from './components/Reasons'
import Memories from './components/Memories'
import Timeline from './components/Timeline'
import LittleThings from './components/LittleThings'
import LoveCalculator from './components/LoveCalculator'
import PhotoStrip from './components/PhotoStrip'
import Stats from './components/Stats'
import QuoteSection from './components/QuoteSection'
import SecretMessage from './components/SecretMessage'
import FinalMessage from './components/FinalMessage'

import FloatingNav from './components/FloatingNav'
import MusicPlayer from './components/MusicPlayer'
import CustomCursor from './components/CustomCursor'

export default function App() {
  // `opened` gates the whole experience behind the opening screen.
  const [opened, setOpened] = useState(false)

  return (
    <>
      <CustomCursor />

      <AnimatePresence>
        {!opened && <OpeningScreen key="opening" onOpen={() => setOpened(true)} />}
      </AnimatePresence>

      {opened && (
        <motion.main
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <FloatingNav />
          <MusicPlayer started={opened} />

          <Hero />
          <LoveLetter />
          <Reasons />
          <Memories />
          <Timeline />
          <LittleThings />
          <LoveCalculator />
          <PhotoStrip />
          <Stats />
          <QuoteSection />
          <SecretMessage />
          <FinalMessage />
        </motion.main>
      )}
    </>
  )
}
