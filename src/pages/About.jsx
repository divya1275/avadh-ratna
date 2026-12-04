import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import { BedIcon, DiningIcon, SpaIcon, LocationIcon } from '../components/Icons'
import { aboutHighlights, images } from '../data/content'

const icons = [BedIcon, DiningIcon, SpaIcon, LocationIcon]

export default function About() {
  return (
    <div className="bg-cream">
      <PageHero image={images.aboutBanner} title="About Us" subtitle="Our story, our passion" />

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:gap-16 md:px-8 md:py-24">
        <Reveal>
          <h2 className="font-display text-4xl leading-tight text-ink md:text-5xl">
            A Luxury Retreat in the Heart of Nature
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-muted md:text-base">
            Avadh Ratna is shaped around quiet mornings, refined service, and spaces that feel
            settled. We keep luxury simple—warm materials, attentive hospitality, and stays that
            never feel hurried.
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-muted md:text-base">
            From intimate deluxe rooms to our signature luxury suites, every detail is chosen for
            comfort, privacy, and a soft sense of place.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <img
            src={images.about}
            alt="Avadh Ratna grounds"
            className="h-[380px] w-full rounded-2xl object-cover md:h-[460px]"
          />
        </Reveal>
      </section>

      <section className="border-t border-line bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 md:px-8 md:py-16">
          {aboutHighlights.map((item, index) => {
            const Icon = icons[index]
            return (
              <Reveal key={item.title} delay={index * 0.08} className="text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 text-gold">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="font-display mt-4 text-xl text-ink">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.text}</p>
              </Reveal>
            )
          })}
        </div>
      </section>
    </div>
  )
}
