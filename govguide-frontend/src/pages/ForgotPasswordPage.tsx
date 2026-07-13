import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Compass, CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'

interface ForgotForm {
  email: string
}

export default function ForgotPasswordPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotForm>()
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const onSubmit = async (_data: ForgotForm) => {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 700))
    setLoading(false)
    setSent(true)
  }

  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-surface px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md rounded-xl2 border border-slate-100 bg-white p-8 shadow-card md:p-10"
      >
        <div className="mb-8 flex flex-col items-center text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white">
            <Compass size={22} />
          </span>
          <h1 className="mt-4 font-display text-2xl font-extrabold text-ink">Reset your password</h1>
          <p className="mt-1.5 text-sm text-slate-500">
            Enter your email and we&apos;ll send you a reset link.
          </p>
        </div>

        {sent ? (
          <div className="flex flex-col items-center gap-3 rounded-xl bg-secondary-light px-5 py-6 text-center">
            <CheckCircle2 size={28} className="text-secondary-dark" />
            <p className="text-sm font-medium text-secondary-dark">
              Password reset emails are not connected to the backend yet. Please contact support for a temporary reset.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
            <Input
              label="Email address"
              type="email"
              icon={<Mail size={16} />}
              placeholder="you@example.com"
              error={errors.email?.message}
              {...register('email', {
                required: 'Email is required',
                pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email address' },
              })}
            />
            <Button type="submit" fullWidth size="lg" isLoading={loading}>
              Send reset link
            </Button>
          </form>
        )}

        <p className="mt-7 text-center text-sm text-slate-500">
          Remembered your password?{' '}
          <Link to="/login" className="font-semibold text-primary hover:underline">
            Log in
          </Link>
        </p>
      </motion.div>
    </div>
  )
}
