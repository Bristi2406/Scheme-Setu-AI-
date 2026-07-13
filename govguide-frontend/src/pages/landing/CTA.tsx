import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import { useAuth } from '../../context/AuthContext'

export default function CTA() {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  return (
    <section className="section-shell py-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-xl2 bg-primary px-8 py-16 text-center md:px-16"
      >
        <div
          aria-hidden
          className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10"
        />
        <div
          aria-hidden
          className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-secondary/20"
        />
        <h2 className="relative font-display text-3xl font-extrabold text-white md:text-4xl">
          Your next scheme is one profile away
        </h2>
        <p className="relative mx-auto mt-3 max-w-md text-sm text-primary-light md:text-base">
          Join citizens across Gujarat who found benefits they didn&apos;t know they qualified for.
        </p>
        <div className="relative mt-8">
          <Button
            size="lg"
            variant="secondary"
            onClick={() => navigate(isAuthenticated ? '/dashboard' : '/register')}
            icon={<Sparkles size={18} />}
          >
            {isAuthenticated ? 'Go to Dashboard' : 'Create Your Free Profile'}
          </Button>
        </div>
      </motion.div>
    </section>
  )
}
