import { useEffect, useMemo, useState } from 'react'
import { Activity, FileText, Plus, Settings, Users } from 'lucide-react'
import { getSchemes } from '../lib/api'
import type { Scheme } from '../types'
import { useToast } from '../context/ToastContext'

export default function AdminDashboardPage() {
  const { showToast } = useToast()
  const [schemes, setSchemes] = useState<Scheme[]>([])
  const [apiUnavailable, setApiUnavailable] = useState(false)

  useEffect(() => {
    let mounted = true

    getSchemes()
      .then((data) => {
        if (!mounted) return
        setSchemes(data)
        setApiUnavailable(false)
      })
      .catch(() => {
        if (!mounted) return
        setSchemes([])
        setApiUnavailable(true)
      })

    return () => {
      mounted = false
    }
  }, [])

  const stats = useMemo(() => [
    { title: 'Total Users', value: '1,245', icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
    { title: 'Active Schemes', value: String(schemes.length), icon: FileText, color: 'text-green-600', bg: 'bg-green-100' },
    { title: 'Applications', value: '8,421', icon: Activity, color: 'text-orange-600', bg: 'bg-orange-100' },
    { title: 'Settings', value: 'System', icon: Settings, color: 'text-gray-600', bg: 'bg-gray-100' },
  ], [schemes.length])

  return (
    <div className="min-h-screen bg-surface px-4 py-12 pt-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 font-display text-3xl font-bold text-ink">Admin Dashboard</h1>

        {apiUnavailable && (
          <div className="mb-5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            Backend is not reachable, so sample admin data is being shown.
          </div>
        )}

        <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.title} className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className={`rounded-lg p-4 ${stat.bg}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                <p className="font-display text-2xl font-bold text-ink">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
            <h2 className="text-lg font-semibold text-ink">Recent Schemes</h2>
            <button
              type="button"
              onClick={() => showToast('Scheme creation is coming soon. Backend create-scheme UI is not connected yet.', 'info')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
            >
              <Plus className="h-4 w-4" /> Add Scheme
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Title</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Department</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {schemes.slice(0, 6).map((scheme, index) => (
                  <tr key={scheme._id || scheme.id || index}>
                    <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">
                      {scheme.title || scheme.name || 'Untitled scheme'}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">{scheme.department}</td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">{scheme.category}</td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <span className="inline-flex rounded-full bg-green-100 px-2 text-xs font-semibold leading-5 text-green-800">
                        Active
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <button
                        type="button"
                        onClick={() => showToast('Scheme editing is coming soon.', 'info')}
                        className="cursor-pointer text-sm font-medium text-primary hover:text-primary-dark"
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
