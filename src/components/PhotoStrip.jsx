import { useState } from 'react'
import ImageWithFallback from './ImageWithFallback'
import { photoStrip } from '../data/memories'

// Analog contact-sheet strip that scrolls slowly and pauses on hover.
export default function PhotoStrip() {
  const [paused, setPaused] = useState(false)
  // duplicate the list so the marquee can loop seamlessly
  const frames = [...photoStrip, ...photoStrip]

  return (
    <section id="strip" className="section bg-cream" style={{ paddingLeft: 0, paddingRight: 0 }}>
      <div
        className="strip"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className={`strip-track playing ${paused ? 'paused' : ''}`}>
          {frames.map((p, i) => (
            <figure className="strip-frame" key={`${p.id}-${i}`}>
              <ImageWithFallback src={p.image} alt={`Us — ${p.date}`} />
              <figcaption className="strip-date">— {p.date} —</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
