import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Compass, Home } from 'lucide-react'
import Button from '../components/ui/Button'

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[calc(100vh-64px)] flex-col items-center justify-center bg-surface px-6 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary-light text-primary"
      >
        <Compass size={36} />
      </motion.div>
      <p className="mt-8 font-mono text-sm font-semibold uppercase tracking-widest text-slate-400">
        Error 404
      </p>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-ink md:text-5xl">
        This page took a wrong turn
      </h1>
      <p className="mt-3 max-w-sm text-slate-500">
        We couldn&apos;t find the page you&apos;re looking for. It may have moved, or the link
        might be off.
      </p>
      <Link to="/" className="mt-8">
        <Button size="lg" icon={<Home size={17} />}>Back to home</Button>
      </Link>
    </div>
  )
}
