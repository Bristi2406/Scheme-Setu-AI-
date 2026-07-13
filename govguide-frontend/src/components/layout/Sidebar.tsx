import { LayoutGrid, Bookmark, Bell, User, Settings, LogOut } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useLocation, useNavigate } from 'react-router-dom'

const navItems = [
  { label: 'Overview', icon: LayoutGrid, path: '/dashboard' },
  { label: 'Saved Schemes', icon: Bookmark, path: '/saved-schemes' },
  { label: 'Notifications', icon: Bell, path: '/notifications' },
  { label: 'Profile', icon: User, path: '/profile' },
  { label: 'Settings', icon: Settings, path: '/settings' },
]

export default function Sidebar() {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-100 bg-white px-4 py-8 md:flex">
      <nav className="flex flex-1 flex-col gap-1">
        {navItems.map(({ label, icon: Icon, path }) => {
          const active = location.pathname === path

          return (
            <button
              key={label}
              onClick={() => navigate(path)}
              className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? 'bg-primary-light text-primary'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-ink'
              }`}
            >
              <Icon size={18} />
              {label}
            </button>
          )
        })}
      </nav>
      <button
        onClick={handleLogout}
        className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-500 transition-colors hover:bg-red-50 hover:text-red-500"
      >
        <LogOut size={18} />
        Log out
      </button>
    </aside>
  )
}
