import { Link } from 'react-router-dom'
import { Compass, Twitter, Linkedin, Mail } from 'lucide-react'

const columns = [
  {
    title: 'Platform',
    links: [
      { label: 'Find Schemes', to: '/search' },
      { label: 'Categories', to: '/#categories' },
      { label: 'How It Works', to: '/#how-it-works' },
      { label: 'Dashboard', to: '/dashboard' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', to: '/about' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Log in', to: '/login' },
      { label: 'Register', to: '/register' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="section-shell grid grid-cols-2 gap-10 py-14 md:grid-cols-5">
        <div className="col-span-2">
          <Link to="/" className="flex items-center gap-2 font-display text-lg font-extrabold text-ink">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
              <Compass size={18} />
            </span>
            Scheme Setu AI
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-500">
            An independent guide to Gujarat government schemes — matched to your
            profile, explained in plain language.
          </p>
          <div className="mt-5 flex gap-3">
            <button
              type="button"
              disabled
              title="Twitter coming soon"
              className="flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-lg border border-slate-200 text-slate-400 opacity-60"
            >
              <Twitter size={16} />
            </button>
            <button
              type="button"
              disabled
              title="LinkedIn coming soon"
              className="flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-lg border border-slate-200 text-slate-400 opacity-60"
            >
              <Linkedin size={16} />
            </button>
            <Link
              to="/contact"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:border-primary hover:text-primary"
              aria-label="Contact"
            >
              <Mail size={16} />
            </Link>
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <p className="eyebrow mb-4">{col.title}</p>
            <ul className="flex flex-col gap-2.5">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-slate-500 hover:text-primary">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-slate-100 py-6">
        <div className="section-shell flex flex-col items-center justify-between gap-3 text-xs text-slate-400 md:flex-row">
          <p>© 2026 Scheme Setu AI. Not an official Government of Gujarat platform.</p>
          <p>Always verify final eligibility on the official department portal.</p>
        </div>
      </div>
    </footer>
  )
}
