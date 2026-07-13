import { motion } from 'framer-motion'
import { UserCheck, MessagesSquare, FileCheck2, Languages } from 'lucide-react'

const features = [
  {
    icon: UserCheck,
    title: 'One profile, every match',
    body: 'Fill your details once. We continuously match you against every scheme in the database — no repeat forms.',
  },
  {
    icon: MessagesSquare,
    title: 'Ask the AI assistant',
    body: 'Confused by eligibility language? Ask in plain words and get an answer grounded in verified scheme data.',
  },
  {
    icon: FileCheck2,
    title: 'Documents, sorted',
    body: 'Every scheme comes with an exact checklist of documents and a direct link to the official application page.',
  },
  {
    icon: Languages,
    title: 'Gujarati, Hindi, English',
    body: 'Read and ask questions in the language you\u2019re comfortable with — not just English legalese.',
  },
]

export default function Features() {
  return (
    <section className="section-shell py-20">
      <div className="mb-12 max-w-lg">
        <p className="eyebrow mb-3">Why Scheme Setu AI</p>
        <h2 className="text-3xl font-bold md:text-4xl">Designed around the citizen, not the department</h2>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="flex gap-5 rounded-xl2 border border-slate-100 bg-white p-7 shadow-card"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary-light text-secondary-dark">
              <f.icon size={22} />
            </span>
            <div>
              <h3 className="font-display text-lg font-bold text-ink">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{f.body}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
