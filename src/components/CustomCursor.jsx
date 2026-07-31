import { useEffect, useRef, useState } from 'react'

/**
 * Subtle custom cursor for pointer devices only. Disabled entirely on
 * touch screens (and when the user prefers reduced motion). Expands
 * softly over anything marked with [data-cursor="hover"], links or buttons.
 */
export default function CustomCursor() {
  const dotRef = useRef(null)
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reduced) return

    setEnabled(true)
    document.body.classList.add('custom-cursor-on')

    let raf
    let x = window.innerWidth / 2
    let y = window.innerHeight / 2

    const move = (e) => {
      x = e.clientX
      y = e.clientY
      const target = e.target
      setHovering(!!target.closest('[data-cursor="hover"], a, button'))
    }

    const render = () => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`
      }
      raf = requestAnimationFrame(render)
    }

    window.addEventListener('mousemove', move)
    raf = requestAnimationFrame(render)

    return () => {
      window.removeEventListener('mousemove', move)
      cancelAnimationFrame(raf)
      document.body.classList.remove('custom-cursor-on')
    }
  }, [])

  if (!enabled) return null
  return <div ref={dotRef} className={`cursor-dot ${hovering ? 'hovering' : ''}`} aria-hidden="true" />
}
