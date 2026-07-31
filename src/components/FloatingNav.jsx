import { useEffect, useState } from 'react'

const items = [
  { id: 'top', label: '♡' },
  { id: 'letter', label: 'Letter' },
  { id: 'memories', label: 'Memories' },
  { id: 'story', label: 'Us' },
  { id: 'forever', label: 'Forever' },
]

// Tiny right-side dot navigation (desktop only — hidden via CSS on mobile).
export default function FloatingNav() {
  const [active, setActive] = useState('top')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -45% 0px' }
    )
    items.forEach((it) => {
      const el = document.getElementById(it.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <nav className="floating-nav" aria-label="Section navigation">
      {items.map((it) => (
        <a
          key={it.id}
          href={`#${it.id}`}
          className={`nav-dot ${active === it.id ? 'active' : ''}`}
          data-cursor="hover"
        >
          <span className="nav-label">{it.label}</span>
          <span className="dot" />
        </a>
      ))}
    </nav>
  )
}
