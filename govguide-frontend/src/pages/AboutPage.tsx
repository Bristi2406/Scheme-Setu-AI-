import { motion } from 'framer-motion'
import { Target, ShieldCheck, Languages, Users } from 'lucide-react'

const values = [
  { icon: Target, title: 'Clarity over jargon', body: 'We translate eligibility rules into plain, everyday language.' },
  { icon: ShieldCheck, title: 'Verified, not guessed', body: 'Every scheme is manually reviewed and re-verified on a schedule.' },
  { icon: Languages, title: 'Built for Gujarat', body: 'Gujarati and Hindi support from day one, not an afterthought.' },
  { icon: Users, title: 'Citizen-first', body: 'We link out to official portals — we never ask for application fees.' },
]

export default function AboutPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="section-shell max-w-3xl text-center">
        <p className="eyebrow mb-3">About Scheme Setu AI</p>
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-3xl font-extrabold md:text-5xl"
        >
          Every Gujarat citizen deserves to know what they qualify for
        </motion.h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600">
          Government schemes exist to help people — but they&apos;re scattered across dozens
          of department websites, written in dense language, and easy to miss. Scheme Setu AI
          brings them into one place, matched to your profile, explained simply.
        </p>
      </div>

      <div className="section-shell mt-16 grid gap-6 md:grid-cols-2">
        {values.map((v, i) => (
          <motion.div
            key={v.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="flex gap-5 rounded-xl2 border border-slate-100 bg-white p-7 shadow-card"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
              <v.icon size={22} />
            </span>
            <div>
              <h3 className="font-display text-lg font-bold text-ink">{v.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{v.body}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="section-shell mt-16 max-w-3xl">
        <div className="rounded-xl2 border border-accent/30 bg-accent-light/40 p-6 text-sm text-ink">
          <strong className="font-semibold">A note on independence:</strong> Scheme Setu AI is not
          an official Government of Gujarat platform. We aggregate and simplify publicly available
          scheme information. Always complete your final application on the official department portal.
        </div>
      </div>
    </div>
  )
}
