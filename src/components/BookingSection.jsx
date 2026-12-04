import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { rooms, getRoomById, formatPrice, images } from '../data/content'

const steps = ['Check Availability', 'Payment', 'Confirmation']

function tonight() {
  return new Date().toISOString().slice(0, 10)
}

function nightsBetween(a, b) {
  if (!a || !b) return 0
  const diff = Math.round((new Date(b) - new Date(a)) / 86400000)
  return diff > 0 ? diff : 0
}

export default function BookingSection({ initial = {} }) {
  const preRoom = initial.roomId || rooms[0].id
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    roomId: getRoomById(preRoom) ? preRoom : rooms[0].id,
    checkIn: initial.checkIn || tonight(),
    checkOut: initial.checkOut || '',
    guests: initial.guests || '2',
    name: '',
    email: '',
    phone: '',
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  })
  const [reference, setReference] = useState('')

  const room = getRoomById(form.roomId)
  const nights = nightsBetween(form.checkIn, form.checkOut)
  const total = useMemo(() => (room && nights ? room.price * nights : 0), [room, nights])

  function update(e) {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  function nextAvailability(e) {
    e.preventDefault()
    if (nights < 1) return
    setStep(1)
  }

  function nextPayment(e) {
    e.preventDefault()
    const ref = `AR-${Date.now().toString().slice(-8)}`
    setReference(ref)
    try {
      const existing = JSON.parse(localStorage.getItem('avadhratna-bookings') || '[]')
      localStorage.setItem(
        'avadhratna-bookings',
        JSON.stringify([
          {
            reference: ref,
            ...form,
            roomName: room.name,
            nights,
            total,
            createdAt: new Date().toISOString(),
          },
          ...existing,
        ]),
      )
    } catch {
      // demo only
    }
    setStep(2)
  }

  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden bg-ink">
        <img
          src={images.corridor}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-ink/25" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="mb-8 flex flex-wrap items-center gap-3">
          {steps.map((label, index) => (
            <div key={label} className="flex items-center gap-3">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${
                  index <= step ? 'bg-gold text-ink' : 'bg-white/80 text-muted'
                }`}
              >
                {index + 1}
              </div>
              <span className={`text-sm ${index <= step ? 'text-white' : 'text-white/70'}`}>{label}</span>
              {index < steps.length - 1 && <span className="mx-1 hidden h-px w-8 bg-white/40 sm:block" />}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.form
              key="availability"
              onSubmit={nextAvailability}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-md space-y-5 rounded-2xl bg-white/95 p-7 soft-shadow backdrop-blur-sm md:p-10"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Booking</p>
                <h2 className="font-display mt-2 text-3xl text-ink md:text-4xl">Check Availability</h2>
                <p className="mt-2 text-sm text-muted">Choose your dates and guest count to continue.</p>
              </div>

              <label className="block">
                <span className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-muted">Room</span>
                <select name="roomId" value={form.roomId} onChange={update} className="input-field">
                  {rooms.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} — {formatPrice(r.price)}/night
                    </option>
                  ))}
                </select>
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-muted">Check In</span>
                  <input
                    required
                    type="date"
                    name="checkIn"
                    min={tonight()}
                    value={form.checkIn}
                    onChange={update}
                    className="input-field"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-muted">Check Out</span>
                  <input
                    required
                    type="date"
                    name="checkOut"
                    min={form.checkIn || tonight()}
                    value={form.checkOut}
                    onChange={update}
                    className="input-field"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-muted">Guests</span>
                <select name="guests" value={form.guests} onChange={update} className="input-field">
                  {[1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>
                      {n} Guest{n > 1 ? 's' : ''}
                    </option>
                  ))}
                </select>
              </label>

              <div className="rounded-xl bg-cream px-4 py-3 text-sm text-ink">
                {nights > 0 ? (
                  <>
                    {nights} night{nights > 1 ? 's' : ''} · Estimated <strong>{formatPrice(total)}</strong>
                  </>
                ) : (
                  'Select valid dates to see your total'
                )}
              </div>

              <button type="submit" disabled={nights < 1} className="btn-dark w-full disabled:opacity-40">
                Find Rooms
              </button>
            </motion.form>
          )}

          {step === 1 && (
            <motion.div
              key="payment"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
              className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]"
            >
              <form onSubmit={nextPayment} className="space-y-4 rounded-2xl bg-white/95 p-6 soft-shadow backdrop-blur-sm md:p-10">
                <h2 className="font-display text-3xl text-ink">Payment</h2>
                <p className="text-sm text-muted">Enter guest and card details to confirm.</p>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block sm:col-span-2">
                    <span className="mb-1 block text-xs uppercase tracking-[0.14em] text-muted">Full name</span>
                    <input required name="name" value={form.name} onChange={update} className="input-field" />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-xs uppercase tracking-[0.14em] text-muted">Email</span>
                    <input required type="email" name="email" value={form.email} onChange={update} className="input-field" />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-xs uppercase tracking-[0.14em] text-muted">Phone</span>
                    <input required name="phone" value={form.phone} onChange={update} className="input-field" />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-1 block text-xs uppercase tracking-[0.14em] text-muted">Name on card</span>
                  <input required name="cardName" value={form.cardName} onChange={update} className="input-field" />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs uppercase tracking-[0.14em] text-muted">Card number</span>
                  <input
                    required
                    name="cardNumber"
                    inputMode="numeric"
                    placeholder="XXXX XXXX XXXX XXXX"
                    value={form.cardNumber}
                    onChange={update}
                    className="input-field"
                  />
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <label className="block">
                    <span className="mb-1 block text-xs uppercase tracking-[0.14em] text-muted">Expiry</span>
                    <input required name="expiry" placeholder="MM/YY" value={form.expiry} onChange={update} className="input-field" />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-xs uppercase tracking-[0.14em] text-muted">CVV</span>
                    <input required name="cvv" inputMode="numeric" placeholder="***" value={form.cvv} onChange={update} className="input-field" />
                  </label>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button type="button" onClick={() => setStep(0)} className="rounded-xl border border-line px-5 py-3 text-sm">
                    Back
                  </button>
                  <button type="submit" className="btn-dark">
                    Pay {formatPrice(total)}
                  </button>
                </div>
                <p className="text-xs text-muted">Demo checkout only — no real payment is processed.</p>
              </form>

              <aside className="h-fit rounded-2xl bg-white/95 p-6 soft-shadow backdrop-blur-sm">
                <img src={room.image} alt={room.name} className="h-44 w-full rounded-xl object-cover" />
                <h3 className="font-display mt-4 text-2xl text-ink">{room.name}</h3>
                <div className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted">Check-in</span>
                    <span>{form.checkIn}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Check-out</span>
                    <span>{form.checkOut}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Guests</span>
                    <span>{form.guests}</span>
                  </div>
                  <div className="flex justify-between border-t border-line pt-3 text-base font-medium text-ink">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>
              </aside>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="confirm"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="max-w-xl rounded-2xl bg-white/95 px-6 py-12 text-center soft-shadow backdrop-blur-sm md:px-12"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-cream text-gold">
                ✓
              </div>
              <h2 className="font-display mt-5 text-4xl text-ink">Booking Confirmed</h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-muted">
                Thank you, {form.name}. Your reservation at Avadh Ratna is confirmed. A receipt will be
                sent to {form.email}.
              </p>
              <p className="mt-6 text-sm text-ink">
                Reference <strong>{reference}</strong>
              </p>
              <p className="mt-2 text-sm text-muted">
                {room.name} · {form.checkIn} → {form.checkOut} · {formatPrice(total)}
              </p>
              <button
                type="button"
                className="btn-dark mt-8"
                onClick={() => {
                  setStep(0)
                  setForm((f) => ({
                    ...f,
                    checkOut: '',
                    name: '',
                    email: '',
                    phone: '',
                    cardName: '',
                    cardNumber: '',
                    expiry: '',
                    cvv: '',
                  }))
                }}
              >
                Book another stay
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
