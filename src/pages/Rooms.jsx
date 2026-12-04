import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import { amenityIconMap } from '../components/Icons'
import { rooms, formatPrice, images } from '../data/content'

export default function Rooms() {
  return (
    <div className="bg-cream">
      <PageHero image={images.hallway} title="Our Rooms" subtitle="A blend of elegance and comfort" />

      <section className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
        <div className="divide-y divide-line">
          {rooms.map((room, index) => (
            <Reveal key={room.id} delay={index * 0.05}>
              <article className="grid items-center gap-8 py-10 md:grid-cols-[0.95fr_1.2fr_auto] md:gap-10">
                <Link to={`/rooms/${room.id}`} className="overflow-hidden rounded-2xl">
                  <img src={room.image} alt={room.name} className="h-56 w-full object-cover md:h-52" />
                </Link>

                <div>
                  <h2 className="font-display text-3xl text-ink">{room.name}</h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{room.description}</p>
                  <div className="mt-5 flex flex-wrap gap-5">
                    {room.amenities.map((item) => {
                      const Icon = amenityIconMap[item]
                      return (
                        <span key={item} className="inline-flex items-center gap-2 text-xs text-ink/70">
                          {Icon ? <Icon className="h-4 w-4 text-ink" /> : null}
                          {item}
                        </span>
                      )
                    })}
                  </div>
                </div>

                <div className="flex flex-col items-start gap-4 md:items-end">
                  <p className="text-ink">
                    <span className="font-display text-3xl">{formatPrice(room.price)}</span>
                    <span className="text-sm text-muted"> / night</span>
                  </p>
                  <Link to={`/booking?room=${room.id}`} className="btn-dark">Book Now</Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}
