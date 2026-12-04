import { useLocation, useNavigate } from 'react-router-dom'
import { hotel } from '../data/content'

function goToSection(id, pathname, navigate) {
  if (pathname !== '/') {
    navigate(`/#${id}`)
    return
  }
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  window.history.replaceState(null, '', `/#${id}`)
}

export default function Footer() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const links = [
    { id: 'rooms', label: 'Rooms' },
    { id: 'about', label: 'About Us' },
    { id: 'booking', label: 'Book Now' },
    { id: 'contact', label: 'Contact' },
  ]

  return (
    <footer className="bg-charcoal text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-display text-2xl text-gold">{hotel.name}</p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/50">Hotel & Resort</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
            A luxury retreat crafted for calm stays, refined dining, and effortless booking.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-gold">Explore</p>
          <div className="mt-4 flex flex-col gap-2 text-sm text-white/75">
            {links.map((link) => (
              <button
                key={link.id}
                type="button"
                className="text-left hover:text-white"
                onClick={() => goToSection(link.id, pathname, navigate)}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-gold">Contact</p>
          <div className="mt-4 space-y-2 text-sm text-white/75">
            <p>{hotel.address}</p>
            <p>{hotel.phone}</p>
            <p>{hotel.email}</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-white/45 md:px-8">
          © {new Date().getFullYear()} Avadh Ratna. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
