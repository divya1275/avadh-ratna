import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import Reveal from '../components/Reveal'
import { StarIcon, featureIconMap } from '../components/Icons'
import { getRoomById, formatPrice, images } from '../data/content'

const ease = [0.22, 1, 0.36, 1]

export default function RoomDetail() {
  const { id } = useParams()
  const room = getRoomById(id)
  const [active, setActive] = useState(0)

  if (!room) {
    return (
      <div className="mx-auto max-w-6xl px-5 py-32 text-center">
        <h1 className="font-display text-3xl">Room not found</h1>
        <Link to="/#rooms" className="btn-dark mt-6 inline-flex">Back to rooms</Link>
      </div>
    )
  }

  const mainImage = room.gallery[active] || room.image

  return (
    <div className="bg-cream">
      <section className="relative min-h-[48vh] overflow-hidden bg-ink md:min-h-[56vh]">
        <img src={mainImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ink/45" />
        <div className="relative mx-auto flex min-h-[48vh] max-w-6xl items-end px-5 pb-12 pt-28 md:min-h-[56vh] md:px-8 md:pb-16">
          <div>
            <p className="text-sm text-white/70">
              <Link to="/" className="hover:text-white">Home</Link>
              <span className="mx-2">›</span>
              <Link to="/#rooms" className="hover:text-white">Rooms</Link>
              <span className="mx-2">›</span>
              <span className="text-white">{room.name}</span>
            </p>
            <motion.h1
              className="font-display mt-3 text-5xl text-white md:text-6xl"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
            >
              {room.name}
            </motion.h1>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.2fr_0.8fr] md:px-8 md:py-20">
        <Reveal>
          <img src={mainImage} alt={room.name} className="h-[360px] w-full rounded-2xl object-cover md:h-[440px]" />
          <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-6">
            {room.gallery.map((src, i) => (
              <button
                key={src + i}
                type="button"
                onClick={() => setActive(i)}
                className={`overflow-hidden rounded-xl ${active === i ? 'ring-2 ring-gold' : ''}`}
              >
                <img src={src} alt="" className="h-20 w-full object-cover md:h-24" />
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="md:pt-2">
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="h-4 w-4" />
                ))}
              </div>
              <span className="text-sm text-ink">{room.rating}</span>
              <span className="text-sm text-muted">(128 reviews)</span>
            </div>
            <h2 className="font-display mt-4 text-4xl text-ink">{room.name}</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">{room.description}</p>
            <p className="mt-8 font-display text-4xl text-ink">
              {formatPrice(room.price)}
              <span className="font-sans text-base text-muted"> / night</span>
            </p>
            <Link to={`/?room=${room.id}#booking`} className="btn-dark mt-6">Book Now</Link>
          </div>
        </Reveal>
      </section>

      <section className="border-t border-line bg-cream-warm">
        <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-16">
          <Reveal>
            <h3 className="font-display text-3xl text-ink">Main Features</h3>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {room.featureIcons.map((feature) => {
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
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 md:px-8">
        <Reveal>
          <div className="relative h-[280px] overflow-hidden rounded-2xl md:h-[360px]">
            <img src={images.hallway} alt="Hotel corridor" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 flex items-center justify-center bg-ink/35 px-6 text-center">
              <p className="font-display text-3xl text-white md:text-4xl">A Stay Beyond Expectations</p>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
