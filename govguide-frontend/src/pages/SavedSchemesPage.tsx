import { useEffect, useState } from 'react'
import { Bookmark, ExternalLink, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar'
import Card from '../components/ui/Card'
import { getSavedSchemes, removeSavedSchemeRequest } from '../lib/api'
import type { Scheme } from '../types'
import { useToast } from '../context/ToastContext'

export default function SavedSchemesPage() {
  const { showToast } = useToast()
  const [savedSchemes, setSavedSchemes] = useState<Scheme[]>([])
  const [loading, setLoading] = useState(true)
  const [apiUnavailable, setApiUnavailable] = useState(false)

  useEffect(() => {
    let mounted = true

    getSavedSchemes()
      .then((data) => {
        if (!mounted) return
        setSavedSchemes(data)
        setApiUnavailable(false)
      })
      .catch(() => {
        if (!mounted) return
        setSavedSchemes([])
        setApiUnavailable(true)
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })

    return () => {
      mounted = false
    }
  }, [])

  const removeSaved = async (scheme: Scheme) => {
    const schemeId = scheme._id || scheme.id
    if (!schemeId) return

    try {
      await removeSavedSchemeRequest(schemeId)
      setSavedSchemes((current) => current.filter((item) => (item._id || item.id) !== schemeId))
      showToast('Scheme removed from saved schemes.', 'success')
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Unable to remove saved scheme.', 'error')
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-64px)] bg-surface">
      <Sidebar />
      <main className="section-shell flex-1 !max-w-none py-10">
        <div className="mb-8">
          <p className="eyebrow mb-2">Saved Schemes</p>
          <h1 className="text-2xl font-bold md:text-3xl">Bookmarked schemes</h1>
        </div>

        {apiUnavailable && (
          <div className="mb-5 max-w-3xl rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            Backend is not reachable. Saved scheme suggestions could not be loaded.
          </div>
        )}

        <div className="grid max-w-3xl gap-4">
          {loading && (
            <Card className="animate-pulse text-sm text-slate-500">Loading saved schemes...</Card>
          )}

          {!loading && savedSchemes.length === 0 && (
            <Card className="text-sm text-slate-500">No saved schemes yet.</Card>
          )}

          {!loading && savedSchemes.map((scheme) => {
            const schemeId = scheme._id || scheme.id || ''
            const title = scheme.title || scheme.name || 'Saved scheme'

            return (
              <Card key={schemeId || title} hoverable className="flex cursor-pointer items-center gap-4">
                <Link to={`/scheme/${schemeId}`} className="flex min-w-0 flex-1 items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                    <Bookmark size={19} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-ink">{title}</p>
                    <p className="text-xs text-slate-400">{scheme.department}</p>
                  </div>
                  <ExternalLink size={17} className="text-slate-400" />
                </Link>
                <button
                  type="button"
                  onClick={() => removeSaved(scheme)}
                  className="cursor-pointer rounded-full p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                  title="Remove saved scheme"
                >
                  <Trash2 size={17} />
                </button>
              </Card>
            )
          })}
        </div>
      </main>
    </div>
  )
}
