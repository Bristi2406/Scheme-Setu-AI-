import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'Is Scheme Setu AI an official government website?',
    a: 'No. Scheme Setu AI is an independent platform that helps you discover schemes. All applications are completed on the official government portal — we link you there directly.',
  },
  {
    q: 'Is my personal information safe?',
    a: 'Yes. Your profile data is encrypted and never sold. You can edit or delete your profile and account at any time from your dashboard.',
  },
  {
    q: 'How often is scheme information updated?',
    a: 'Our content team reviews and re-verifies scheme data on a regular cycle, and every scheme page shows a "last verified" date.',
  },
  {
    q: 'What if I am not sure I am eligible?',
    a: 'Use the AI assistant on any scheme page to ask specific questions. For legally sensitive cases, we also point you to the right department contact.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="bg-white py-20">
      <div className="section-shell max-w-3xl">
        <div className="mb-10">
          <p className="eyebrow mb-3">FAQ</p>
          <h2 className="text-3xl font-bold md:text-4xl">Common questions</h2>
        </div>
        <div className="flex flex-col gap-3">
          {faqs.map((f, i) => (
            <div key={f.q} className="rounded-xl border border-slate-100 bg-surface">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                aria-expanded={openIndex === i}
              >
                <span className="text-sm font-semibold text-ink md:text-base">{f.q}</span>
                <motion.span animate={{ rotate: openIndex === i ? 180 : 0 }} transition={{ duration: 0.2 }}>
                  <ChevronDown size={18} className="shrink-0 text-slate-400" />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-sm leading-relaxed text-slate-500">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
