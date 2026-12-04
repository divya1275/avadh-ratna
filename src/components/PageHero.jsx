import { motion } from 'motion/react'

const ease = [0.22, 1, 0.36, 1]

export default function PageHero({ image, title, subtitle, tall = false }) {
  return (
    <section className={`relative overflow-hidden bg-ink ${tall ? 'min-h-[58vh]' : 'min-h-[46vh]'} md:min-h-[52vh]`}>
      <motion.img
        src={image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.4, ease }}
      />
      <div className="absolute inset-0 hero-scrim" />
      <div className={`relative mx-auto flex max-w-6xl items-end px-5 pb-12 pt-28 md:px-8 md:pb-16 ${tall ? 'min-h-[58vh]' : 'min-h-[46vh]'} md:min-h-[52vh]`}>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease }}
        >
          <h1 className="font-display text-5xl text-white md:text-6xl">{title}</h1>
          {subtitle ? <p className="mt-3 text-sm text-white/80 md:text-base">{subtitle}</p> : null}
        </motion.div>
      </div>
    </section>
  )
}
