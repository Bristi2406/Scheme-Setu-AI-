import { motion } from 'framer-motion'
import { ArrowRight, MapPin, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import SearchBar from '../../components/ui/SearchBar'
import { useAuth } from '../../context/AuthContext'

export default function Hero() {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()

  return (
    <section className="relative overflow-hidden pb-20 pt-16 md:pb-28 md:pt-20">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-primary-light/60 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 left-[-10%] h-[420px] w-[420px] rounded-full bg-secondary-light/50 blur-3xl"
      />

      <div className="section-shell relative grid items-center gap-14 md:grid-cols-2">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary-light bg-primary-light/60 px-3.5 py-1.5"
          >
            <MapPin size={14} className="text-primary" />
            <span className="text-xs font-semibold text-primary">Built for Gujarat citizens</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="text-4xl font-extrabold leading-[1.1] tracking-tight md:text-6xl"
          >
            Every scheme you
            <br />
            qualify for. <span className="text-primary">One profile.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mt-5 max-w-md text-base leading-relaxed text-slate-600 md:text-lg"
          >
            Stop searching a dozen government websites. Tell us about yourself once and
            our AI matches you to Gujarat &amp; central schemes, in plain Gujarati,
            Hindi or English.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <Button size="lg" onClick={() => navigate(isAuthenticated ? '/dashboard' : '/register')} icon={<Sparkles size={18} />}>
              Find My Schemes
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate('/#how-it-works')}
              icon={<ArrowRight size={18} />}
            >
              How it works
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-9 max-w-lg"
          >
            <SearchBar />
          </motion.div>
        </div>

        <div className="relative mx-auto h-[420px] w-full max-w-md" aria-hidden>
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="absolute inset-0 rounded-[2rem] border border-slate-100 bg-white/70 shadow-cardHover backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="absolute left-8 right-8 top-10 h-24 rounded-[1.75rem] bg-gradient-to-r from-primary-light via-white to-secondary-light"
          />
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="absolute left-10 right-16 top-40 h-20 -skew-y-6 rounded-2xl border border-primary-light bg-primary-light/60"
          />
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="absolute left-16 right-10 top-56 h-20 skew-y-6 rounded-2xl border border-secondary-light bg-secondary-light/70"
          />
          <div className="absolute bottom-10 left-12 right-12 h-16 rounded-2xl border border-slate-100 bg-white/80" />
          <div className="absolute inset-x-14 bottom-14 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          <div className="absolute inset-x-20 bottom-20 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />
        </div>
      </div>
    </section>
  )
}
