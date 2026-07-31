import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import SectionHeader from './SectionHeader'
import ImageWithFallback from './ImageWithFallback'
import { timeline } from '../data/timeline'

export default function Timeline() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 65%', 'end 60%'],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 80, damping: 24 })

  return (
    <section id="story" className="section bg-lavender">
      <div className="container">
        <SectionHeader label="our story" title="How we got here" center />

        <div className="timeline" ref={ref}>
          <div className="timeline-line">
            <motion.div className="timeline-line-fill" style={{ scaleY, height: '100%' }} />
          </div>

          {timeline.map((ev, i) => {
            const side = i % 2 === 0 ? 'left' : 'right'
            return (
              <div className={`tl-row ${side}`} key={i}>
                <span className="tl-dot" />
                <motion.div
                  className="tl-card"
                  initial={{ opacity: 0, x: side === 'left' ? -30 : 30, y: 10 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
                  data-cursor="hover"
                >
                  <span className="tl-date">{ev.date}</span>
                  <h3>{ev.title}</h3>
                  <p>{ev.text}</p>
                  {ev.image && (
                    <div className="tl-img">
                      <ImageWithFallback src={ev.image} alt={ev.title} />
                    </div>
                  )}
                </motion.div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
