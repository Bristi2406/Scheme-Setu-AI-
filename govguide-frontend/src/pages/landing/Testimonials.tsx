import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'

const testimonials = [
  {
    quote:
      'I found out about a tractor subsidy I had never heard of, even though I have been farming for 20 years.',
    name: 'Rekha Patel',
    role: 'Farmer, Anand district',
  },
  {
    quote:
      'The AI assistant explained the scholarship rules in Gujarati in a way that finally made sense to me.',
    name: 'Karan Thakor',
    role: 'Student, Surat',
  },
  {
    quote:
      'As a small workshop owner, I did not know where to even start looking for MSME subsidies. This sorted it out in minutes.',
    name: 'Bhavesh Solanki',
    role: 'MSME owner, Rajkot',
  },
]

export default function Testimonials() {
  return (
    <section className="section-shell py-20">
      <div className="mb-12 max-w-lg">
        <p className="eyebrow mb-3">Testimonials</p>
        <h2 className="text-3xl font-bold md:text-4xl">Citizens finding schemes they didn&apos;t know existed</h2>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.1 }}
            className="flex flex-col rounded-xl2 border border-slate-100 bg-white p-7 shadow-card"
          >
            <Quote size={22} className="text-accent" />
            <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">{t.quote}</p>
            <div className="mt-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-light font-mono text-xs font-bold text-primary">
                {t.name.split(' ').map((n) => n[0]).join('')}
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">{t.name}</p>
                <p className="text-xs text-slate-400">{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
