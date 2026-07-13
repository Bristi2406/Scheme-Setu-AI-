import { motion } from 'framer-motion'
import { Tractor, GraduationCap, HeartPulse, Briefcase, Home, Users } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const categories = [
  { icon: Tractor, label: 'Agriculture', count: 62 },
  { icon: GraduationCap, label: 'Education', count: 48 },
  { icon: HeartPulse, label: 'Health & Welfare', count: 55 },
  { icon: Briefcase, label: 'Employment & MSME', count: 71 },
  { icon: Home, label: 'Housing', count: 24 },
  { icon: Users, label: 'Women & Child', count: 39 },
]

export default function Categories() {
  const navigate = useNavigate()

  return (
    <section id="categories" className="section-shell py-20">
      <div className="mb-12 max-w-lg">
        <p className="eyebrow mb-3">Popular Categories</p>
        <h2 className="text-3xl font-bold md:text-4xl">Browse by what matters to you</h2>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {categories.map((c, i) => (
          <motion.button
            key={c.label}
            type="button"
            onClick={() => navigate(`/search?category=${encodeURIComponent(c.label)}`)}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="group flex cursor-pointer flex-col items-start gap-4 rounded-xl2 border border-slate-100 bg-white p-6 text-left shadow-card transition-all hover:-translate-y-1 hover:shadow-cardHover"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-light text-primary transition-colors group-hover:bg-primary group-hover:text-white">
              <c.icon size={20} />
            </span>
            <div>
              <p className="font-display text-base font-bold text-ink">{c.label}</p>
              <p className="font-mono text-xs text-slate-400">{c.count} schemes</p>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  )
}
