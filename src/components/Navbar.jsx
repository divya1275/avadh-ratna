import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { hotel } from '../data/content'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'rooms', label: 'Rooms' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact' },
]

function LogoMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M12 3c4.2 4.2 6.2 7.4 6.2 11.1A6.2 6.2 0 1 1 5.8 14.1C5.8 10.4 7.8 7.2 12 3Z" />
      <path d="M12 10.5c1.4 1.4 2 2.4 2 3.5a2 2 0 1 1-4 0c0-1.1.6-2.1 2-3.5Z" />
    </svg>
  )
}

function goToSection(id, { pathname, navigate, setOpen }) {
  setOpen?.(false)
  if (pathname !== '/') {
    navigate(`/#${id}`)
    return
  }
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  window.history.replaceState(null, '', `/#${id}`)
}

export default function Navbar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  const onHomeTop = pathname === '/' && !scrolled && !open
  const light = onHomeTop || (pathname.startsWith('/rooms/') && !scrolled && !open)
  const solid = !light

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  useEffect(() => {
    if (pathname !== '/') {
      setActive('')
      return undefined
    }
    const ids = ['home', 'rooms', 'about', 'booking', 'contact']
    const onScroll = () => {
      let current = 'home'
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 140) current = id
      }
      setActive(current === 'booking' ? 'rooms' : current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${solid ? 'border-b border-line bg-white/95 shadow-sm backdrop-blur' : 'bg-transparent'}`}>
      <div className="mx-auto grid h-[78px] max-w-6xl grid-cols-[auto_1fr_auto] items-center gap-4 px-5 md:px-8">
        <button type="button" className="flex items-center gap-2.5 text-left" onClick={() => goToSection('home', { pathname, navigate, setOpen })}>
          <span className="text-gold"><LogoMark /></span>
          <div className="leading-none">
            <p className={`font-display text-[1.4rem] ${light ? 'text-white' : 'text-ink'}`}>{hotel.name}</p>
            <p className={`mt-1 text-[9px] font-semibold uppercase tracking-[0.22em] ${light ? 'text-white/70' : 'text-muted'}`}>
              Hotel & Resort
            </p>
          </div>
        </button>

        <nav className="hidden items-center justify-center gap-8 md:flex">
          {links.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => goToSection(link.id, { pathname, navigate, setOpen })}
              className={`text-[15px] font-medium transition ${
                light
                  ? active === link.id ? 'text-white' : 'text-white/75 hover:text-white'
                  : active === link.id ? 'text-ink' : 'text-muted hover:text-ink'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-3">
          <button type="button" onClick={() => goToSection('booking', { pathname, navigate, setOpen })} className="btn-gold hidden sm:inline-flex">
            Book Now
          </button>
          <button type="button" className="md:hidden" aria-label="Menu" onClick={() => setOpen((v) => !v)}>
            <div className="flex w-5 flex-col gap-1.5">
              <span className={`h-0.5 w-full transition ${light ? 'bg-white' : 'bg-ink'} ${open ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`h-0.5 w-full transition ${light ? 'bg-white' : 'bg-ink'} ${open ? 'opacity-0' : ''}`} />
              <span className={`h-0.5 w-full transition ${light ? 'bg-white' : 'bg-ink'} ${open ? '-translate-y-2 -rotate-45' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-line bg-white md:hidden">
            <nav className="flex flex-col px-5 py-5">
              {links.map((link) => (
                <button key={link.id} type="button" onClick={() => goToSection(link.id, { pathname, navigate, setOpen })} className="py-3 text-left text-base text-ink">
                  {link.label}
                </button>
              ))}
              <button type="button" onClick={() => goToSection('booking', { pathname, navigate, setOpen })} className="btn-gold mt-2">
                Book Now
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
