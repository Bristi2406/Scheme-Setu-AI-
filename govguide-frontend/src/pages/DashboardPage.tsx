import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Bell, Bookmark, GraduationCap, Landmark, Sparkles, Tractor } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import SearchBar from '../components/ui/SearchBar'
import { useAuth } from '../context/AuthContext'
import { getRecentlyViewedSchemes, getRecommendedSchemes, getSavedSchemes } from '../lib/api'
import type { Scheme } from '../types'

const notifications = [
  { text: 'A new scheme matching your profile was added: "Namo Saraswati Yojana".', time: '2h ago' },
  { text: 'Application deadline for "iKhedut Tractor Subsidy" is in 12 days.', time: '1d ago' },
]

function iconForScheme(scheme: Scheme) {
  const value = `${scheme.category} ${scheme.department}`.toLowerCase()
  if (value.includes('farmer') || value.includes('agriculture')) return Tractor
  if (value.includes('student') || value.includes('education')) return GraduationCap
  return Landmark
}

export default function DashboardPage() {
  const { user, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [recommended, setRecommended] = useState<Scheme[]>([])
  const [savedSchemes, setSavedSchemes] = useState<Scheme[]>([])
  const [recentlyViewed, setRecentlyViewed] = useState<Scheme[]>([])
  const [apiUnavailable, setApiUnavailable] = useState(false)

  useEffect(() => {
    if (!isAuthenticated) return

    let mounted = true
    getRecommendedSchemes()
      .then((data) => {
        if (!mounted) return
        setRecommended(data)
        setApiUnavailable(false)
      })
      .catch(() => {
        if (!mounted) return
        setRecommended([])
        setApiUnavailable(true)
      })

    getSavedSchemes()
      .then((data) => {
        if (mounted) setSavedSchemes(data)
      })
      .catch(() => {
        if (mounted) setSavedSchemes([])
      })

    getRecentlyViewedSchemes()
      .then((data) => {
        if (mounted) setRecentlyViewed(data)
      })
      .catch(() => {
        if (mounted) setRecentlyViewed([])
      })

    return () => {
      mounted = false
    }
  }, [isAuthenticated, user?.profile])

  const eligibleSchemes = useMemo(() => recommended.slice(0, 3), [recommended])
  const visibleSavedSchemes = useMemo(() => savedSchemes.slice(0, 3), [savedSchemes])
  const visibleRecentlyViewed = useMemo(() => recentlyViewed.slice(0, 3), [recentlyViewed])

  return (
    <div className="flex min-h-[calc(100vh-64px)] bg-surface">
      <Sidebar />
      <main className="section-shell flex-1 !max-w-none py-10">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-2">Dashboard</p>
            <h1 className="text-2xl font-bold md:text-3xl">
              Welcome back, {user?.name || 'friend'}
            </h1>
          </div>
          <div className="w-full max-w-sm">
            <SearchBar size="md" onSearch={(query) => navigate(query ? `/search?query=${encodeURIComponent(query)}` : '/search')} />
          </div>
        </div>

        {apiUnavailable && (
          <div className="mb-5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            Backend recommendations are not reachable. Please start the API to load scheme matches.
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Card className="mb-8 flex flex-col items-start justify-between gap-4 border-primary-light bg-primary-light/40 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
                <Sparkles size={22} />
              </span>
              <div>
                <p className="font-display text-base font-bold text-ink">
                  Your profile is ready for scheme matching
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Add income, occupation, and location details to improve AI recommendations.
                </p>
              </div>
            </div>
            <Button size="sm" icon={<ArrowUpRight size={15} />} onClick={() => navigate('/profile')}>
              Complete profile
            </Button>
          </Card>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-ink">Schemes you&apos;re eligible for</h2>
              <button
                type="button"
                onClick={() => navigate('/search')}
                className="cursor-pointer text-sm font-semibold text-primary hover:underline"
              >
                View all
              </button>
            </div>
            <div className="flex flex-col gap-4">
              {eligibleSchemes.length === 0 && (
                <Card className="text-sm text-slate-500">
                  No recommendations yet. Complete your profile to improve matches.
                </Card>
              )}
              {eligibleSchemes.map((scheme, index) => {
                const Icon = iconForScheme(scheme)
                const title = scheme.title || scheme.name || 'Untitled scheme'
                const match = scheme.matchPercentage ?? scheme.matchPercent ?? 100
                const schemeId = scheme._id || scheme.id

                return (
                  <motion.div
                    key={scheme._id || scheme.id || title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                  >
                    <Card
                      hoverable
                      role="button"
                      tabIndex={0}
                      onClick={() => schemeId && navigate(`/scheme/${schemeId}`)}
                      onKeyDown={(event) => {
                        if ((event.key === 'Enter' || event.key === ' ') && schemeId) navigate(`/scheme/${schemeId}`)
                      }}
                      className="flex cursor-pointer items-center gap-4"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary-light text-secondary-dark">
                        <Icon size={20} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold text-ink">{title}</p>
                        <p className="text-xs text-slate-400">{scheme.department}</p>
                        {scheme.whyEligible?.[0] && (
                          <p className="mt-1 text-xs text-slate-500">{scheme.whyEligible[0]}</p>
                        )}
                      </div>
                      <span className="shrink-0 rounded-lg bg-secondary-light px-2 py-1 font-mono text-xs font-bold text-secondary-dark">
                        {match}% match
                      </span>
                    </Card>
                  </motion.div>
                )
              })}
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <Bookmark size={16} className="text-primary" />
                <button
                  type="button"
                  onClick={() => navigate('/saved-schemes')}
                  className="cursor-pointer font-display text-base font-bold text-ink hover:text-primary"
                >
                  Saved Schemes
                </button>
              </div>
              <Card className="flex flex-col gap-3">
                {visibleSavedSchemes.length === 0 && (
                  <p className="text-sm text-slate-500">No saved schemes yet.</p>
                )}
                {visibleSavedSchemes.map((scheme) => (
                  <button
                    key={scheme._id || scheme.id || scheme.title || scheme.name}
                    type="button"
                    onClick={() => navigate(`/scheme/${scheme._id || scheme.id}`)}
                    className="flex cursor-pointer items-center justify-between text-left"
                  >
                    <div>
                      <p className="text-sm font-semibold text-ink">{scheme.title || scheme.name}</p>
                      <p className="text-xs text-slate-400">{scheme.department}</p>
                    </div>
                  </button>
                ))}
              </Card>
            </div>

            <div>
              <div className="mb-4 flex items-center gap-2">
                <Bookmark size={16} className="text-primary" />
                <h2 className="font-display text-base font-bold text-ink">Recently Viewed</h2>
              </div>
              <Card className="flex flex-col gap-3">
                {visibleRecentlyViewed.length === 0 && (
                  <p className="text-sm text-slate-500">Open a scheme detail page to build your recent list.</p>
                )}
                {visibleRecentlyViewed.map((scheme) => (
                  <button
                    key={scheme._id || scheme.id || scheme.title || scheme.name}
                    type="button"
                    onClick={() => navigate(`/scheme/${scheme._id || scheme.id}`)}
                    className="flex cursor-pointer items-center justify-between text-left"
                  >
                    <div>
                      <p className="text-sm font-semibold text-ink">{scheme.title || scheme.name}</p>
                      <p className="text-xs text-slate-400">{scheme.department}</p>
                    </div>
                  </button>
                ))}
              </Card>
            </div>

            <div>
              <div className="mb-4 flex items-center gap-2">
                <Bell size={16} className="text-primary" />
                <button
                  type="button"
                  onClick={() => navigate('/notifications')}
                  className="cursor-pointer font-display text-base font-bold text-ink hover:text-primary"
                >
                  Notifications
                </button>
              </div>
              <Card className="flex flex-col gap-4">
                {notifications.map((notification, index) => (
                  <div key={index} className="text-sm">
                    <p className="text-slate-600">{notification.text}</p>
                    <p className="mt-1 font-mono text-[11px] text-slate-400">{notification.time}</p>
                  </div>
                ))}
              </Card>
            </div>

            <div>
              <h2 className="mb-4 font-display text-base font-bold text-ink">Quick Actions</h2>
              <div className="flex flex-col gap-2.5">
                <Button variant="outline" fullWidth onClick={() => navigate('/profile')}>Edit profile</Button>
                <Button variant="outline" fullWidth disabled title="Coming soon">Ask the AI assistant (Coming soon)</Button>
                <Button variant="ghost" fullWidth onClick={() => navigate('/search')}>Browse all schemes</Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
