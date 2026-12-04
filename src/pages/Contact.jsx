import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import { MapPinIcon, PhoneIcon, MailIcon } from '../components/Icons'
import { hotel, images } from '../data/content'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  return (
    <div className="bg-cream">
      <PageHero image={images.contactBg} title="Contact Us" subtitle="We’d love to hear from you" />

      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-16 lg:grid-cols-2 md:px-8 md:py-20">
        <Reveal>
          <div className="space-y-8">
            <div className="flex gap-4">
              <span className="text-gold"><MapPinIcon /></span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Location</p>
                <p className="mt-2 text-ink">{hotel.address}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-gold"><PhoneIcon /></span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Call Us</p>
                <a href={`tel:${hotel.phone.replace(/\s/g, '')}`} className="mt-2 block text-ink">{hotel.phone}</a>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-gold"><MailIcon /></span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Email</p>
                <a href={`mailto:${hotel.email}`} className="mt-2 block text-ink">{hotel.email}</a>
              </div>
            </div>
            <img src={images.about} alt="" className="mt-4 h-56 w-full rounded-2xl object-cover" />
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="rounded-2xl bg-white p-6 soft-shadow md:p-8">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div key="sent" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  <h2 className="font-display text-3xl text-ink">Message sent</h2>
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
                    setForm({ name: '', email: '', message: '' })
                  }}
                >
                  <h2 className="font-display text-3xl text-ink">Send Message</h2>
                  <label className="block">
                    <span className="mb-1 block text-xs uppercase tracking-[0.14em] text-muted">Name</span>
                    <input required className="input-field" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-xs uppercase tracking-[0.14em] text-muted">Email</span>
                    <input required type="email" className="input-field" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-xs uppercase tracking-[0.14em] text-muted">Message</span>
                    <textarea required rows={5} className="input-field resize-y" value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} />
                  </label>
                  <button type="submit" className="btn-dark">Send Message</button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
