import { useState, FormEvent } from 'react'
import { Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

interface SearchBarProps {
  placeholder?: string
  onSearch?: (query: string) => void
  size?: 'md' | 'lg'
}

export default function SearchBar({
  placeholder = 'Search schemes — e.g. "farmer subsidy" or "scholarship"',
  onSearch,
  size = 'md',
}: SearchBarProps) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = query.trim()
    if (onSearch) {
      onSearch(trimmed)
      return
    }
    navigate(trimmed ? `/search?query=${encodeURIComponent(trimmed)}` : '/search')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex w-full items-center gap-2 rounded-2xl border border-slate-200 bg-white shadow-card focus-within:border-primary focus-within:ring-2 focus-within:ring-primary-light ${
        size === 'lg' ? 'p-2' : 'p-1.5'
      }`}
    >
      <Search size={size === 'lg' ? 20 : 18} className="ml-3 shrink-0 text-slate-400" />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        aria-label="Search government schemes"
        className={`w-full bg-transparent text-ink placeholder:text-slate-400 focus:outline-none ${
          size === 'lg' ? 'text-base py-2' : 'text-sm py-1.5'
        }`}
      />
      <button
        type="submit"
        className={`shrink-0 cursor-pointer rounded-xl bg-primary font-semibold text-white transition-colors hover:bg-primary-dark ${
          size === 'lg' ? 'px-6 py-2.5 text-sm' : 'px-4 py-1.5 text-sm'
        }`}
      >
        Search
      </button>
    </form>
  )
}
