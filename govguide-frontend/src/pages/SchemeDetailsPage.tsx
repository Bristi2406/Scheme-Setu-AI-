import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AlertCircle, ArrowRight, Bookmark, CheckCircle, FileText } from 'lucide-react'
import { getSavedSchemes, getSchemeById, removeSavedSchemeRequest, saveSchemeRequest } from '../lib/api'
import type { Scheme } from '../types'
import { useToast } from '../context/ToastContext'
import { getSchemeLinkLabel, isValidHttpUrl } from '../lib/schemeLinks'
import { useAuth } from '../context/AuthContext'

export default function SchemeDetailsPage() {
  const { id } = useParams()
  const { showToast } = useToast()
  const { isAuthenticated } = useAuth()
  const [scheme, setScheme] = useState<Scheme | null>(null)
  const [isSaved, setIsSaved] = useState(false)
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(true)
  const [apiUnavailable, setApiUnavailable] = useState(false)

  useEffect(() => {
    let mounted = true

    if (!id) {
      setScheme(null)
      setLoading(false)
      return
    }

    getSchemeById(id)
      .then((data) => {
        if (!mounted) return
        setScheme(data)
        setApiUnavailable(false)
      })
      .catch(() => {
        if (!mounted) return
        setScheme(null)
        setApiUnavailable(true)
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })

    return () => {
      mounted = false
    }
  }, [id])

  useEffect(() => {
    if (!isAuthenticated || !id) {
      setIsSaved(false)
      return
    }

    let mounted = true
    getSavedSchemes()
      .then((items) => {
        if (!mounted) return
        setIsSaved(items.some((item) => (item._id || item.id) === id))
      })
      .catch(() => {
        if (mounted) setIsSaved(false)
      })

    return () => {
      mounted = false
    }
  }, [id, isAuthenticated])

  const eligibility = useMemo(() => {
    const criteria = scheme?.eligibilityCriteria
    if (!criteria) return ['Review the official scheme guidelines before applying.']

    const items = [
      criteria.minAge ? `Minimum age: ${criteria.minAge}` : '',
      criteria.maxAge ? `Maximum age: ${criteria.maxAge}` : '',
      criteria.maxIncome ? `Family income must be less than Rs. ${criteria.maxIncome.toLocaleString('en-IN')} per annum` : '',
      criteria.studentRequired ? 'Applicant must be a student' : '',
      criteria.farmerRequired ? 'Applicant must be a farmer' : '',
      criteria.bplRequired ? 'BPL status is required' : '',
      criteria.gender ? `Gender requirement: ${criteria.gender}` : '',
    ].filter(Boolean)

    return items.length ? items : ['No strict eligibility criteria listed.']
  }, [scheme])

  if (loading || !scheme) {
    return (
      <div className="min-h-screen bg-surface px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-xl2 bg-white p-8 shadow-card">
          <p className="text-sm text-gray-500">{loading ? 'Loading scheme details...' : 'Scheme details could not be loaded.'}</p>
        </div>
      </div>
    )
  }

  const title = scheme.title || scheme.name || 'Untitled scheme'
  const benefits = scheme.benefits?.length ? scheme.benefits : [scheme.benefit || 'Benefit details will be updated soon.']
  const documents = scheme.requiredDocuments?.length ? scheme.requiredDocuments : ['Aadhar Card', 'Income Certificate', 'Bank Passbook copy']
  const deadline = scheme.deadline ? new Date(scheme.deadline).toLocaleDateString() : 'Open'
  const lastUpdated = scheme.lastUpdated ? new Date(scheme.lastUpdated).toLocaleDateString() : 'Recently updated'
  const officialLink = isValidHttpUrl(scheme.officialLink) ? scheme.officialLink : undefined
  const officialLinkLabel = getSchemeLinkLabel(scheme)
  const match = scheme.matchPercentage ?? scheme.matchPercent ?? 100
  const schemeId = scheme._id || scheme.id || id

  const toggleSaved = async () => {
    if (!schemeId) return

    if (!isAuthenticated) {
      showToast('Please log in to save schemes.', 'info')
      return
    }

    setSaving(true)
    try {
      if (isSaved) {
        await removeSavedSchemeRequest(schemeId)
        setIsSaved(false)
        showToast('Scheme removed from saved schemes.', 'success')
      } else {
        await saveSchemeRequest(schemeId)
        setIsSaved(true)
        showToast('Scheme saved.', 'success')
      }
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Unable to update saved scheme.', 'error')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="min-h-screen bg-surface px-4 py-12 pt-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link to="/search" className="mb-6 inline-block text-sm text-gray-500 hover:text-primary">
          Back to Search
        </Link>

        {apiUnavailable && (
          <div className="mb-5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            Backend is not reachable. Scheme details could not be refreshed.
          </div>
        )}

        <div className="overflow-hidden rounded-xl2 bg-white shadow-card">
          <div className="relative bg-gradient-to-r from-primary to-primary-dark p-8 text-white">
            <button
              type="button"
              onClick={toggleSaved}
              disabled={saving}
              className="absolute right-8 top-8 cursor-pointer rounded-full bg-white/20 p-2 backdrop-blur-sm transition-colors hover:bg-white/30"
              title={isSaved ? 'Remove saved scheme' : 'Save scheme'}
            >
              <Bookmark className={`h-5 w-5 text-white ${isSaved ? 'fill-white' : ''}`} />
            </button>
            <div className="mb-4 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur-sm">
              {scheme.department}
            </div>
            <h1 className="mb-2 font-display text-3xl font-bold">{title}</h1>
            <p className="max-w-3xl text-blue-100">{scheme.description}</p>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <div className="space-y-8 md:col-span-2">
                <section>
                  <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold text-ink">
                    <CheckCircle className="text-green-500" /> Benefits
                  </h2>
                  <ul className="space-y-3">
                    {benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-green-500" />
                        <span className="text-gray-700">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold text-ink">
                    <AlertCircle className="text-accent" /> Eligibility Criteria
                  </h2>
                  <ul className="space-y-3">
                    {eligibility.map((criteria, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-accent" />
                        <span className="text-gray-700">{criteria}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                {(scheme.whyEligible?.length || scheme.missingRequirements?.length) && (
                  <section>
                    <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold text-ink">
                      <CheckCircle className="text-green-500" /> Recommendation Notes
                    </h2>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="rounded-lg border border-green-100 bg-green-50 p-4">
                        <h3 className="mb-2 text-sm font-semibold text-green-800">Why eligible</h3>
                        <ul className="space-y-2 text-sm text-green-700">
                          {(scheme.whyEligible?.length ? scheme.whyEligible : ['No matching reasons available yet.']).map((item, index) => (
                            <li key={index}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-lg border border-amber-100 bg-amber-50 p-4">
                        <h3 className="mb-2 text-sm font-semibold text-amber-800">Missing requirements</h3>
                        <ul className="space-y-2 text-sm text-amber-700">
                          {(scheme.missingRequirements?.length ? scheme.missingRequirements : ['No missing requirements found.']).map((item, index) => (
                            <li key={index}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </section>
                )}

                <section>
                  <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold text-ink">
                    <FileText className="text-blue-500" /> Required Documents
                  </h2>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {documents.map((doc, index) => (
                      <div key={index} className="flex items-center gap-2 rounded-lg border border-gray-100 bg-gray-50 p-3 text-sm text-gray-700">
                        <FileText className="h-4 w-4 text-gray-400" /> {doc}
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              <aside className="space-y-6">
                <div className="rounded-xl border border-blue-100 bg-blue-50 p-6">
                  <h3 className="mb-2 font-semibold text-ink">Application Deadline</h3>
                  <p className="mb-6 font-display text-lg text-primary-dark">{deadline}</p>
                  <div className="mb-6 space-y-2 text-sm text-slate-600">
                    <p><span className="font-semibold text-ink">Last updated:</span> {lastUpdated}</p>
                    {officialLink && (
                      <p>
                        <span className="font-semibold text-ink">Official website:</span>{' '}
                        <a href={officialLink} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                          {new URL(officialLink).hostname}
                        </a>
                      </p>
                    )}
                  </div>

                  {officialLink ? (
                    <a
                      href={officialLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 font-medium text-white shadow-sm transition-colors hover:bg-primary-dark"
                    >
                      {officialLinkLabel} <ArrowRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      title="Official application link coming soon"
                      className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 font-medium text-white opacity-60 shadow-sm"
                    >
                      Apply Now (Coming soon)
                    </button>
                  )}
                </div>

                <div className="rounded-xl border border-gray-100 bg-gray-50 p-6">
                  <h3 className="mb-4 font-semibold text-ink">AI Eligibility Check</h3>
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-green-500 text-xl font-bold text-green-600">
                      {match}%
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Highly Eligible</p>
                      <p className="text-xs text-gray-500">Based on your profile</p>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
