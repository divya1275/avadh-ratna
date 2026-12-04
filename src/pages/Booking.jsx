import { useSearchParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import BookingSection from '../components/BookingSection'
import { images } from '../data/content'

export default function Booking() {
  const [params] = useSearchParams()

  return (
    <div className="bg-cream">
      <PageHero
        image={images.corridor}
        title="Book Your Stay"
        subtitle="Plan your perfect getaway"
      />
      <section className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
        <BookingSection
          initial={{
            roomId: params.get('room') || undefined,
            checkIn: params.get('checkIn') || undefined,
            checkOut: params.get('checkOut') || undefined,
            guests: params.get('guests') || undefined,
          }}
        />
      </section>
    </div>
  )
}
