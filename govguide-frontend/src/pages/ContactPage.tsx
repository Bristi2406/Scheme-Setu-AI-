import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { Mail, MessageSquare, User, MapPin, Phone } from 'lucide-react'
import { useState } from 'react'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import { useToast } from '../context/ToastContext'

interface ContactForm {
  name: string
  email: string
  message: string
}

const contactInfo = [
  { icon: Mail, label: 'support@Scheme Setu.ai' },
  { icon: Phone, label: '+91 79 4000 1234' },
  { icon: MapPin, label: 'Gandhinagar, Gujarat, India' },
]

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactForm>()
  const [loading, setLoading] = useState(false)
  const { showToast } = useToast()

  const onSubmit = async (_data: ContactForm) => {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 700))
    setLoading(false)
    showToast('Message sent — we\u2019ll get back to you soon.', 'success')
    reset()
  }

  return (
    <div className="section-shell py-16 md:py-24">
      <div className="mb-14 max-w-lg">
        <p className="eyebrow mb-3">Contact</p>
        <h1 className="text-3xl font-extrabold md:text-4xl">We&apos;d love to hear from you</h1>
        <p className="mt-3 text-slate-600">
          Questions, feedback, or found an outdated scheme? Let us know.
        </p>
      </div>

      <div className="grid gap-10 md:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, x: -14 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="md:col-span-2"
        >
          <div className="flex flex-col gap-5">
            {contactInfo.map((c) => (
              <div key={c.label} className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light text-primary">
                  <c.icon size={17} />
                </span>
                <span className="text-sm text-ink">{c.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 14 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-5 rounded-xl2 border border-slate-100 bg-white p-7 shadow-card md:col-span-3"
        >
          <Input
            label="Full name"
            icon={<User size={16} />}
            placeholder="Your name"
            error={errors.name?.message}
            {...register('name', { required: 'Name is required' })}
          />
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
          <div className="w-full">
            <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink">
              Message
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-3.5 top-3.5 text-slate-400">
                <MessageSquare size={16} />
              </span>
              <textarea
                id="message"
                rows={5}
                placeholder="How can we help?"
                className={`w-full resize-none rounded-xl border bg-white py-2.5 pl-10 pr-3.5 text-sm text-ink placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary-light ${
                  errors.message ? 'border-red-300' : 'border-slate-200'
                }`}
                {...register('message', { required: 'Please write a message' })}
              />
            </div>
            {errors.message && (
              <p className="mt-1.5 text-xs font-medium text-red-500">{errors.message.message}</p>
            )}
          </div>
          <Button type="submit" size="lg" isLoading={loading}>
            Send message
          </Button>
        </motion.form>
      </div>
    </div>
  )
}
