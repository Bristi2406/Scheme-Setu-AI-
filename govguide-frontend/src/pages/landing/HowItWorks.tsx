import { motion } from 'framer-motion'

const steps = [
  { n: '01', title: 'Create your profile', body: 'Age, district, income, occupation, category — takes under 3 minutes.' },
  { n: '02', title: 'Get matched instantly', body: 'Our engine checks your profile against state & central scheme rules.' },
  { n: '03', title: 'Review & ask questions', body: 'See eligibility, benefits and documents. Ask the AI assistant anything unclear.' },
  { n: '04', title: 'Apply on the official portal', body: 'We link you directly to the government site to complete your application.' },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-20">
      <div className="section-shell">
        <div className="mb-14 max-w-lg">
          <p className="eyebrow mb-3">How It Works</p>
          <h2 className="text-3xl font-bold md:text-4xl">From profile to application in four steps</h2>
        </div>
        <div className="grid gap-8 md:grid-cols-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="relative"
            >
              <p className="font-mono text-4xl font-bold text-primary-light">{s.n}</p>
              <h3 className="mt-3 font-display text-base font-bold text-ink">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{s.body}</p>
              {i < steps.length - 1 && (
                <div className="absolute right-[-16px] top-4 hidden h-px w-8 bg-slate-200 md:block" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
