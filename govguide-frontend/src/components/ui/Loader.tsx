import { motion } from 'framer-motion'

interface LoaderProps {
  label?: string
  size?: number
  fullScreen?: boolean
}

export default function Loader({ label = 'Loading', size = 28, fullScreen = false }: LoaderProps) {
  const spinner = (
    <div className="flex flex-col items-center gap-3">
      <motion.div
        style={{ width: size, height: size }}
        className="rounded-full border-[3px] border-primary-light border-t-primary"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
      />
      {label && <p className="font-mono text-xs uppercase tracking-wider text-slate-400">{label}</p>}
    </div>
  )

  if (fullScreen) {
    return (
      <div className="flex min-h-[60vh] w-full items-center justify-center">{spinner}</div>
    )
  }

  return spinner
}
