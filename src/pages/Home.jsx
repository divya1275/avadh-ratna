import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import Reveal from '../components/Reveal'
import BookingSection from '../components/BookingSection'
import {
  ChevronRightIcon,
  amenityIconMap,
  featureIconMap,
  BedIcon,
  DiningIcon,
  SpaIcon,
  LocationIcon,
  MapPinIcon,
  PhoneIcon,
  MailIcon,
  StarIcon,
} from '../components/Icons'
import {
  rooms,
  formatPrice,
  images,
  aboutHighlights,
  hotel,
} from '../data/content'

const ease = [0.22, 1, 0.36, 1]
const aboutIcons = [BedIcon, DiningIcon, SpaIcon, LocationIcon]
const featured = rooms.find((r) => r.id === 'room-7') || rooms[rooms.length - 1]

function CalendarIcon() {
  return (
    <svg className="h-4 w-4 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  )
}

function GuestsIcon() {
  return (
    <svg className="h-4 w-4 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <circle cx="9" cy="8" r="3" />
      <path d="M3 19c0-3 2.5-5 6-5s6 2 6 5" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M17 14c2.5.2 4 1.8 4 4.5" />
    </svg>
  )
}

function scrollToId(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function SectionBanner({ title, image, align = 'center', subtitle }) {
  const left = align === 'left'
  return (
    <div
      className={`section-banner flex px-5 py-20 md:px-8 md:py-24 ${
        left ? 'items-end' : 'items-center justify-center text-center'
      }`}
    >
      <img src={image} alt="" className="section-banner__img" />
      <div className="section-banner__scrim" />
      <div className={`relative w-full ${left ? 'mx-auto max-w-6xl pb-2' : ''}`}>
        <Reveal>
          <h2 className="font-display text-4xl text-white md:text-5xl">{title}</h2>
          {subtitle ? <p className="mt-3 text-sm text-white/80 md:text-base">{subtitle}</p> : null}
        </Reveal>
      </div>
    </div>
  )
}

export default function Home() {
  const location = useLocation()
  const [form, setForm] = useState({ checkIn: '', checkOut: '', guests: '2' })
  const [bookingSeed, setBookingSeed] = useState({})
  const [contact, setContact] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [galleryIndex, setGalleryIndex] = useState(0)

  useEffect(() => {
    const hash = location.hash.replace('#', '')
    const params = new URLSearchParams(location.search)
    const roomId = params.get('room')
    if (roomId) setBookingSeed((prev) => ({ ...prev, roomId }))
    if (params.get('checkIn') || params.get('checkOut') || params.get('guests')) {
      setBookingSeed((prev) => ({
        ...prev,
        checkIn: params.get('checkIn') || prev.checkIn,
        checkOut: params.get('checkOut') || prev.checkOut,
        guests: params.get('guests') || prev.guests,
      }))
    }
    if (!hash) return
    const t = setTimeout(() => scrollToId(hash), 100)
    return () => clearTimeout(t)
  }, [location.hash, location.search])

  function onHeroCheck(e) {
    e.preventDefault()
    setBookingSeed({
      checkIn: form.checkIn,
      checkOut: form.checkOut,
      guests: form.guests,
    })
    scrollToId('booking')
  }

  function bookRoom(roomId) {
    setBookingSeed((prev) => ({ ...prev, roomId }))
    scrollToId('booking')
  }

  return (
    <>
      {/* Hero — real hotel exterior, full-bleed */}
      <section id="home" className="relative min-h-[100svh] scroll-mt-0 overflow-hidden bg-ink">
        <motion.img
          src={images.heroWide}
          alt="Avadh Ratna hotel exterior"
          className="absolute inset-0 h-full w-full object-cover object-center"
          initial={{ opacity: 0.85, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/25 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-ink/20" />

        <div className="relative mx-auto flex min-h-[100svh] max-w-6xl items-center px-5 pb-36 pt-28 md:px-8 md:pb-32">
          <div className="max-w-xl">
            <motion.p
              className="text-sm tracking-[0.28em] text-gold"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
            >
              HOTEL & RESORT · LUCKNOW
            </motion.p>
            <motion.h1
              className="font-display mt-4 text-[2.85rem] leading-[1.05] text-white sm:text-6xl md:text-7xl"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.05, ease }}
            >
              Avadh Ratna
            </motion.h1>
            <motion.p
              className="mt-5 max-w-md text-base text-white/85"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease }}
            >
              Experience luxury & comfort in the heart of Lucknow.
            </motion.p>
            <motion.div
              className="mt-8"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22, ease }}
            >
              <button type="button" onClick={() => scrollToId('rooms')} className="btn-gold">
                Explore Rooms <ChevronRightIcon className="h-4 w-4" />
              </button>
            </motion.div>
          </div>
        </div>

        <motion.form
          onSubmit={onHeroCheck}
          className="absolute inset-x-0 bottom-5 mx-auto w-[min(1000px,92%)] overflow-hidden rounded-2xl bg-white/95 backdrop-blur-sm soft-shadow md:bottom-8"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.28, ease }}
        >
          <div className="grid grid-cols-2 gap-0 md:grid-cols-[1fr_1px_1fr_1px_0.9fr_auto]">
            <label className="flex items-center gap-2 px-3 py-3 md:gap-3 md:px-6 md:py-4">
              <CalendarIcon />
              <span className="min-w-0 flex-1">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted md:text-[11px]">Check In</span>
                <input required type="date" className="booking-input" value={form.checkIn} onChange={(e) => setForm((f) => ({ ...f, checkIn: e.target.value }))} />
              </span>
            </label>
            <div className="hidden bg-line md:block" />
            <label className="flex items-center gap-2 border-l border-line px-3 py-3 md:gap-3 md:border-0 md:px-6 md:py-4">
              <CalendarIcon />
              <span className="min-w-0 flex-1">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted md:text-[11px]">Check Out</span>
                <input required type="date" className="booking-input" value={form.checkOut} onChange={(e) => setForm((f) => ({ ...f, checkOut: e.target.value }))} />
              </span>
            </label>
            <div className="hidden bg-line md:block" />
            <label className="col-span-2 flex items-center gap-2 border-t border-line px-3 py-3 md:col-span-1 md:gap-3 md:border-0 md:px-6 md:py-4">
              <GuestsIcon />
              <span className="min-w-0 flex-1">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted md:text-[11px]">Guests</span>
                <select className="booking-input" value={form.guests} onChange={(e) => setForm((f) => ({ ...f, guests: e.target.value }))}>
                  {[1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>
                  ))}
                </select>
              </span>
            </label>
            <div className="col-span-2 border-t border-line p-2.5 md:col-span-1 md:border-0 md:p-3">
              <button type="submit" className="btn-dark h-full min-h-[48px] w-full rounded-xl md:min-w-[180px]">
                Check Availability
              </button>
            </div>
          </div>
        </motion.form>
      </section>

      {/* Rooms grid */}
      <section className="bg-cream-warm">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
          <Reveal className="mb-12 text-center">
            <p className="text-sm tracking-[0.22em] text-gold">— Our Rooms —</p>
            <h2 className="font-display mt-3 text-4xl text-ink md:text-5xl">Elegant Rooms & Suites</h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-muted">
              Designed for your comfort and quiet luxury.
            </p>
          </Reveal>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {rooms.map((room, index) => (
              <Reveal key={room.id} delay={index * 0.08}>
                <article className="group overflow-hidden rounded-2xl bg-white soft-shadow">
                  <Link to={`/rooms/${room.id}`} className="block overflow-hidden">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="aspect-[4/3] h-auto w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </Link>
                  <div className="p-6">
                    <h3 className="font-display text-2xl text-ink">{room.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{room.short}</p>
                    <div className="mt-5 flex items-center justify-between gap-3">
                      <p className="text-sm text-ink">
                        from <span className="font-semibold">{formatPrice(room.price)}</span>
                        <span className="text-muted"> / night</span>
                      </p>
                      <button type="button" onClick={() => bookRoom(room.id)} className="text-sm font-medium text-gold hover:text-gold-deep">
                        Book →
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Rooms list */}
      <section id="rooms" className="scroll-mt-24 bg-white">
        <SectionBanner title="Our Rooms" image={images.hallway} subtitle="A blend of elegance and comfort" />

        <div className="mx-auto max-w-6xl space-y-8 px-5 py-16 md:px-8 md:py-20">
          {rooms.map((room, index) => (
            <Reveal key={room.id} delay={index * 0.05}>
              <article className="flex flex-col overflow-hidden rounded-2xl bg-cream-warm soft-shadow md:flex-row md:items-stretch">
                <div className="aspect-[5/4] w-full shrink-0 overflow-hidden md:aspect-auto md:min-h-[280px] md:w-[420px] lg:w-[460px]">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="h-full min-h-[260px] w-full object-cover object-[center_40%] md:min-h-full"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col justify-center gap-3 px-5 py-5 md:gap-3 md:px-8 md:py-7">
                  <h3 className="font-display text-2xl text-ink md:text-3xl">{room.name}</h3>
                  <p className="max-w-xl text-sm leading-relaxed text-muted">{room.description}</p>
                  <div className="flex flex-wrap gap-x-5 gap-y-2">
                    {room.amenities.slice(0, 3).map((item) => {
                      const Icon = amenityIconMap[item]
                      return (
                        <span key={item} className="inline-flex items-center gap-2 text-xs text-ink/70">
                          {Icon ? <Icon className="h-4 w-4" /> : null}
                          {item}
                        </span>
                      )
                    })}
                  </div>
                  <div className="mt-1 flex flex-wrap items-center justify-between gap-4">
                    <p className="text-ink">
                      <span className="font-display text-2xl md:text-3xl">{formatPrice(room.price)}</span>
                      <span className="text-sm text-muted"> / night</span>
                    </p>
                    <div className="flex gap-3">
                      <Link
                        to={`/rooms/${room.id}`}
                        className="rounded-full border border-line bg-white px-5 py-2.5 text-sm text-ink"
                      >
                        Details
                      </Link>
                      <button type="button" onClick={() => bookRoom(room.id)} className="btn-dark">
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured suite */}
      <section className="bg-cream">
        <SectionBanner title={featured.name} image={featured.image} align="left" />

        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.2fr_0.8fr] md:px-8 md:py-20">
          <Reveal>
            <img
              src={featured.gallery[galleryIndex] || featured.image}
              alt={featured.name}
              className="h-[320px] w-full rounded-2xl object-cover md:h-[420px]"
            />
            <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-6">
              {featured.gallery.map((src, i) => (
                <button
                  key={src + i}
                  type="button"
                  onClick={() => setGalleryIndex(i)}
                  className={`overflow-hidden rounded-xl ${galleryIndex === i ? 'ring-2 ring-gold' : ''}`}
                >
                  <img src={src} alt="" className="h-20 w-full object-cover md:h-24" />
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="h-4 w-4" />
                ))}
              </div>
              <span className="text-sm text-ink">{featured.rating}</span>
              <span className="text-sm text-muted">(128 reviews)</span>
            </div>
            <h3 className="font-display mt-4 text-4xl text-ink">{featured.name}</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted">{featured.description}</p>
            <p className="mt-8 font-display text-4xl text-ink">
              {formatPrice(featured.price)}
              <span className="font-sans text-base text-muted"> / night</span>
            </p>
            <button type="button" onClick={() => bookRoom(featured.id)} className="btn-dark mt-6 w-fit">
              Book Now
            </button>
          </Reveal>
        </div>

        <div className="border-t border-line bg-cream-warm">
          <div className="mx-auto max-w-6xl px-5 py-14 md:px-8">
            <Reveal>
              <h3 className="font-display text-3xl text-ink">Main Features</h3>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {featured.featureIcons.map((feature) => {
                  const Icon = featureIconMap[feature.icon]
                  return (
                    <div key={feature.label} className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-gold">
                        {Icon ? <Icon className="h-5 w-5" /> : null}
                      </span>
                      <p className="text-sm font-medium text-ink">{feature.label}</p>
                    </div>
                  )
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-24 bg-white">
        <SectionBanner title="About Us" image={images.aboutBanner} subtitle="Our story, our passion" />

        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:gap-16 md:px-8 md:py-20">
          <Reveal>
            <p className="text-sm tracking-[0.22em] text-gold">— About Us —</p>
            <h3 className="font-display mt-3 text-4xl leading-tight text-ink md:text-5xl">
              A Luxury Retreat in the Heart of Lucknow
            </h3>
            <p className="mt-5 text-[15px] leading-relaxed text-muted md:text-base">
              Avadh Ratna is shaped around quiet mornings, refined service, and spaces that feel
              settled. We keep luxury simple — warm materials, attentive hospitality, and stays that
              never feel hurried.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted md:text-base">
              From intimate deluxe rooms to our signature suites, every detail is chosen for comfort,
              privacy, and a soft sense of place.
            </p>
            <button type="button" onClick={() => scrollToId('booking')} className="btn-dark mt-8">
              Book Now
            </button>
          </Reveal>
          <Reveal delay={0.1}>
            <img
              src={images.lobby}
              alt="Avadh Ratna entrance"
              className="aspect-[4/5] w-full rounded-2xl object-cover"
            />
          </Reveal>
        </div>

        <div className="border-t border-line bg-cream-warm">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 md:px-8 md:py-16">
            {aboutHighlights.map((item, index) => {
              const Icon = aboutIcons[index]
              return (
                <Reveal key={item.title} delay={index * 0.08} className="text-center">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 text-gold">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h4 className="font-display mt-4 text-xl text-ink">{item.title}</h4>
                  <p className="mt-2 text-sm text-muted">{item.text}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Booking */}
      <section id="booking" className="scroll-mt-24">
        <BookingSection key={JSON.stringify(bookingSeed)} initial={bookingSeed} />
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-24 bg-white">
        <SectionBanner title="Contact Us" image={images.contactBg} subtitle="We’d love to hear from you" />

        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-2 md:px-8 md:py-20">
          <Reveal>
            <div className="space-y-8">
              <div className="flex gap-4">
                <span className="mt-0.5 text-gold"><MapPinIcon /></span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Location</p>
                  <p className="mt-2 text-ink">{hotel.address}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="mt-0.5 text-gold"><PhoneIcon /></span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Call Us</p>
                  <a href={`tel:${hotel.phone.replace(/\s/g, '')}`} className="mt-2 block text-ink">{hotel.phone}</a>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="mt-0.5 text-gold"><MailIcon /></span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Email Us</p>
                  <a href={`mailto:${hotel.email}`} className="mt-2 block text-ink">{hotel.email}</a>
                </div>
              </div>
              <div className="overflow-hidden rounded-2xl border border-line">
                <img src={images.hallway} alt="" className="h-52 w-full object-cover" />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-line bg-cream-warm p-6 md:p-8">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div key="sent" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <h3 className="font-display text-3xl text-ink">Message sent</h3>
                    <p className="mt-3 text-sm text-muted">Thank you. We’ll reply within one business day.</p>
                    <button type="button" className="btn-dark mt-6" onClick={() => setSent(false)}>Send another</button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    className="space-y-4"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    onSubmit={(e) => {
                      e.preventDefault()
                      setSent(true)
                      setContact({ name: '', email: '', message: '' })
                    }}
                  >
                    <h3 className="font-display text-3xl text-ink">Send Message</h3>
                    <label className="block">
                      <span className="mb-1 block text-xs uppercase tracking-[0.14em] text-muted">Name</span>
                      <input required className="input-field" value={contact.name} onChange={(e) => setContact((c) => ({ ...c, name: e.target.value }))} />
                    </label>
                    <label className="block">
                      <span className="mb-1 block text-xs uppercase tracking-[0.14em] text-muted">Email</span>
                      <input required type="email" className="input-field" value={contact.email} onChange={(e) => setContact((c) => ({ ...c, email: e.target.value }))} />
                    </label>
                    <label className="block">
                      <span className="mb-1 block text-xs uppercase tracking-[0.14em] text-muted">Message</span>
                      <textarea required rows={5} className="input-field resize-y" value={contact.message} onChange={(e) => setContact((c) => ({ ...c, message: e.target.value }))} />
                    </label>
                    <button type="submit" className="btn-dark">Send Message</button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
