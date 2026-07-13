import { motion } from 'framer-motion'

const stats = [
  { value: '340+', label: 'Schemes tracked' },
  { value: '33', label: 'Districts covered' },
  { value: '3', label: 'Languages supported' },
  { value: '30d', label: 'Data refresh cycle' },
]

export default function Stats() {
  return (
    <section className="border-y border-slate-100 bg-white py-14">
      <div className="section-shell grid grid-cols-2 gap-8 md:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="text-center md:text-left"
          >
            <p className="font-display text-3xl font-extrabold text-primary md:text-4xl">{s.value}</p>
            <p className="mt-1 text-sm text-slate-500">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
