import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Bookmark, Briefcase, FileText, Filter, Search, Users } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { getSavedSchemes, removeSavedSchemeRequest, saveSchemeRequest, searchSchemes } from '../lib/api'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import type { Pagination, Scheme, SearchHistoryItem } from '../types'
import { getSchemeLinkLabel, isValidHttpUrl } from '../lib/schemeLinks'

const categoryOptions = ['Student', 'Farmer', 'Women', 'Senior Citizen', 'Business/MSME', 'Healthcare', 'Housing', 'Women & Child']
const booleanFilters = [
  ['student', 'Student'],
  ['farmer', 'Farmer'],
  ['widow', 'Widow'],
  ['seniorCitizen', 'Senior Citizen'],
  ['businessOwner', 'Business Owner'],
  ['minority', 'Minority'],
  ['disability', 'Disability'],
  ['bplStatus', 'BPL Status'],
] as const

const defaultPagination: Pagination = {
  page: 1,
  limit: 10,
  total: 0,
  totalPages: 1,
  hasPrevious: false,
  hasNext: false,
}

export default function SearchPage() {
  const { isAuthenticated } = useAuth()
  const { showToast } = useToast()
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchTerm, setSearchTerm] = useState(() => searchParams.get('query') || '')
  const [selectedCategory, setSelectedCategory] = useState(() => searchParams.get('category') || '')
  const [incomeLevel, setIncomeLevel] = useState('Any Income')
  const [district, setDistrict] = useState('')
  const [department, setDepartment] = useState('')
  const [education, setEducation] = useState('')
  const [occupation, setOccupation] = useState('')
  const [gender, setGender] = useState('')
  const [sort, setSort] = useState<'match' | 'updated' | 'deadline' | 'alphabetical'>('match')
  const [flags, setFlags] = useState<Record<string, boolean>>({})
  const [page, setPage] = useState(1)
  const [schemes, setSchemes] = useState<Scheme[]>([])
  const [pagination, setPagination] = useState<Pagination>(defaultPagination)
  const [searchHistory, setSearchHistory] = useState<SearchHistoryItem[]>([])
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(true)
  const [apiUnavailable, setApiUnavailable] = useState(false)

  useEffect(() => {
    const query = searchParams.get('query') || ''
    const category = searchParams.get('category') || ''
    setSearchTerm(query)
    setSelectedCategory(category)
    setPage(1)
  }, [searchParams])

  const incomeValue = useMemo(() => {
    if (incomeLevel === 'Below 1 Lakh') return 100000
    if (incomeLevel === '1 Lakh - 2 Lakh') return 200000
    if (incomeLevel === '2 Lakh - 3 Lakh') return 300000
    if (incomeLevel === '3 Lakh - 5 Lakh') return 500000
    if (incomeLevel === 'Above 5 Lakh') return 700000
    return undefined
  }, [incomeLevel])

  useEffect(() => {
    let mounted = true
    setLoading(true)

    searchSchemes({
      query: searchTerm.trim() || undefined,
      category: selectedCategory || undefined,
      income: incomeValue,
      district: district.trim() || undefined,
      department: department.trim() || undefined,
      education: education.trim() || undefined,
      occupation: occupation.trim() || undefined,
      gender: gender || undefined,
      student: flags.student || undefined,
      farmer: flags.farmer || undefined,
      widow: flags.widow || undefined,
      seniorCitizen: flags.seniorCitizen || undefined,
      businessOwner: flags.businessOwner || undefined,
      minority: flags.minority || undefined,
      disability: flags.disability || undefined,
      bplStatus: flags.bplStatus || undefined,
      sort,
      page,
      limit: 10,
    })
      .then((data) => {
        if (!mounted) return
        setSchemes(data.schemes)
        setPagination(data.pagination)
        setSearchHistory(data.searchHistory || [])
        setApiUnavailable(false)
      })
      .catch(() => {
        if (!mounted) return
        setSchemes([])
        setPagination(defaultPagination)
        setApiUnavailable(true)
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })

    return () => {
      mounted = false
    }
  }, [searchTerm, selectedCategory, incomeValue, district, department, education, occupation, gender, flags, sort, page])

  useEffect(() => {
    if (!isAuthenticated) {
      setSavedIds(new Set())
      return
    }

    let mounted = true
    getSavedSchemes()
      .then((items) => {
        if (!mounted) return
        setSavedIds(new Set(items.map((item) => item._id || item.id).filter(Boolean) as string[]))
      })
      .catch(() => {
        if (mounted) setSavedIds(new Set())
      })

    return () => {
      mounted = false
    }
  }, [isAuthenticated])

  const updateQueryParams = (query: string, category = selectedCategory) => {
    const params = new URLSearchParams(searchParams)
    if (query.trim()) params.set('query', query.trim())
    else params.delete('query')
    if (category) params.set('category', category)
    else params.delete('category')
    setSearchParams(params, { replace: true })
  }

  const setFlag = (key: string, checked: boolean) => {
    setFlags((current) => ({ ...current, [key]: checked }))
    setPage(1)
  }

  const toggleSaved = async (scheme: Scheme) => {
    const schemeId = scheme._id || scheme.id
    if (!schemeId) return

    if (!isAuthenticated) {
      showToast('Please log in to save schemes.', 'info')
      return
    }

    try {
      if (savedIds.has(schemeId)) {
        await removeSavedSchemeRequest(schemeId)
        setSavedIds((current) => {
          const next = new Set(current)
          next.delete(schemeId)
          return next
        })
        showToast('Scheme removed from saved schemes.', 'success')
      } else {
        await saveSchemeRequest(schemeId)
        setSavedIds((current) => new Set(current).add(schemeId))
        showToast('Scheme saved.', 'success')
      }
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Unable to update saved scheme.', 'error')
    }
  }

  const visiblePages = Array.from({ length: pagination.totalPages }, (_, index) => index + 1)
    .filter((value) => Math.abs(value - pagination.page) <= 2 || value === 1 || value === pagination.totalPages)

  return (
    <div className="min-h-screen bg-surface px-4 py-12 pt-24 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row">
        <aside className="h-fit w-full rounded-xl2 bg-white p-6 shadow-card md:w-1/4">
          <div className="mb-6 flex items-center gap-2">
            <Filter className="h-5 w-5 text-primary" />
            <h2 className="font-display text-xl font-semibold text-ink">Filters</h2>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="mb-2 text-sm font-medium text-gray-700">Category</h3>
              <select
                value={selectedCategory}
                onChange={(event) => {
                  const value = event.target.value
                  setSelectedCategory(value)
                  setPage(1)
                  updateQueryParams(searchTerm, value)
                }}
                className="w-full cursor-pointer rounded-md border-gray-300 text-sm shadow-sm focus:border-primary focus:ring-primary"
              >
                <option value="">All Categories</option>
                {categoryOptions.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>

            <div>
              <h3 className="mb-2 text-sm font-medium text-gray-700">Income Range</h3>
              <select
                value={incomeLevel}
                onChange={(event) => {
                  setIncomeLevel(event.target.value)
                  setPage(1)
                }}
                className="w-full cursor-pointer rounded-md border-gray-300 text-sm shadow-sm focus:border-primary focus:ring-primary"
              >
                <option>Any Income</option>
                <option>Below 1 Lakh</option>
                <option>1 Lakh - 2 Lakh</option>
                <option>2 Lakh - 3 Lakh</option>
                <option>3 Lakh - 5 Lakh</option>
                <option>Above 5 Lakh</option>
              </select>
            </div>

            <div>
              <h3 className="mb-2 text-sm font-medium text-gray-700">Gender</h3>
              <select
                value={gender}
                onChange={(event) => {
                  setGender(event.target.value)
                  setPage(1)
                }}
                className="w-full cursor-pointer rounded-md border-gray-300 text-sm shadow-sm focus:border-primary focus:ring-primary"
              >
                <option value="">Any Gender</option>
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
              </select>
            </div>

            {[
              ['district', 'District', district, setDistrict],
              ['department', 'Department', department, setDepartment],
              ['education', 'Education', education, setEducation],
              ['occupation', 'Occupation', occupation, setOccupation],
            ].map(([key, label, value, setter]) => (
              <div key={String(key)}>
                <h3 className="mb-2 text-sm font-medium text-gray-700">{String(label)}</h3>
                <input
                  value={String(value)}
                  onChange={(event) => {
                    ;(setter as (next: string) => void)(event.target.value)
                    setPage(1)
                  }}
                  placeholder={`e.g. ${label === 'District' ? 'Anand' : label === 'Occupation' ? 'Farmer' : label}`}
                  className="w-full rounded-md border-gray-300 text-sm shadow-sm focus:border-primary focus:ring-primary"
                />
              </div>
            ))}

            <div>
              <h3 className="mb-2 text-sm font-medium text-gray-700">Eligibility</h3>
              <div className="space-y-2">
                {booleanFilters.map(([key, label]) => (
                  <label key={key} className="flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={Boolean(flags[key])}
                      onChange={(event) => setFlag(key, event.target.checked)}
                      className="cursor-pointer rounded text-primary focus:ring-primary"
                    />
                    <span className="text-sm text-gray-600">{label}</span>
                  </label>
                ))}
              </div>
            </div>

            {searchHistory.length > 0 && (
              <div>
                <h3 className="mb-2 text-sm font-medium text-gray-700">Recent Searches</h3>
                <div className="flex flex-wrap gap-2">
                  {searchHistory.slice(0, 5).map((item, index) => (
                    <button
                      key={`${item.query}-${item.searchedAt}-${index}`}
                      type="button"
                      onClick={() => {
                        setSearchTerm(item.query || '')
                        setSelectedCategory(item.category || '')
                        setDistrict(item.district || '')
                        setDepartment(item.department || '')
                        updateQueryParams(item.query || '', item.category || '')
                        setPage(1)
                      }}
                      className="cursor-pointer rounded-full bg-primary-light px-3 py-1 text-xs font-medium text-primary-dark hover:bg-primary-light/70"
                    >
                      {item.query || item.category || item.department || item.district}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>

        <main className="w-full md:w-3/4">
          <div className="mb-4 flex flex-col gap-3 lg:flex-row">
            <div className="relative flex-1">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full rounded-xl2 border border-gray-300 bg-white py-4 pl-10 pr-3 leading-5 shadow-sm transition-shadow placeholder:text-gray-500 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary sm:text-sm"
                placeholder="Search by scheme, benefits, department, eligibility, district"
                value={searchTerm}
                onChange={(event) => {
                  const value = event.target.value
                  setSearchTerm(value)
                  setPage(1)
                  updateQueryParams(value)
                }}
              />
            </div>
            <select
              value={sort}
              onChange={(event) => {
                setSort(event.target.value as typeof sort)
                setPage(1)
              }}
              className="cursor-pointer rounded-xl2 border border-gray-300 bg-white px-4 py-3 text-sm shadow-sm focus:border-primary focus:ring-primary"
            >
              <option value="match">Highest Match %</option>
              <option value="updated">Recently Updated</option>
              <option value="deadline">Application Deadline</option>
              <option value="alphabetical">Alphabetical A-Z</option>
            </select>
          </div>

          {apiUnavailable && (
            <div className="mb-5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
              Backend is not reachable. Please start the API to load schemes.
            </div>
          )}

          <div className="mb-4 text-sm text-gray-500">
            {loading ? 'Searching schemes...' : `${pagination.total} scheme${pagination.total === 1 ? '' : 's'} found`}
          </div>

          <div className="space-y-4">
            {loading && Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="animate-pulse rounded-xl2 bg-white p-6 shadow-card">
                <div className="mb-3 h-5 w-2/3 rounded bg-gray-200" />
                <div className="mb-4 h-4 w-1/2 rounded bg-gray-100" />
                <div className="h-4 w-full rounded bg-gray-100" />
              </div>
            ))}

            {!loading && schemes.map((scheme, index) => {
              const schemeId = scheme._id || scheme.id || String(index + 1)
              const title = scheme.title || scheme.name || 'Untitled scheme'
              const match = scheme.matchPercentage ?? scheme.matchPercent
              const firstBenefit = scheme.benefits?.[0] || scheme.benefit
              const firstReason = scheme.whyEligible?.[0]
              const firstDocument = scheme.requiredDocuments?.[0]
              const officialLink = isValidHttpUrl(scheme.officialLink) ? scheme.officialLink : undefined

              return (
                <motion.div
                  key={schemeId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04 }}
                  className="rounded-xl2 border border-gray-100 bg-white p-6 shadow-card transition-shadow hover:shadow-cardHover"
                >
                  <div className="flex justify-between gap-4">
                    <div>
                      <h3 className="mb-2 font-display text-xl font-semibold text-ink">
                        <Link to={`/scheme/${schemeId}`} className="transition-colors hover:text-primary">
                          {title}
                        </Link>
                      </h3>
                      <div className="mb-4 flex flex-wrap gap-3 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Briefcase className="h-4 w-4" /> {scheme.department}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="h-4 w-4" /> {scheme.category}
                        </span>
                      </div>
                      <div className="space-y-2 text-sm text-gray-600">
                        {firstBenefit && <p><span className="font-medium text-ink">Benefit:</span> {firstBenefit}</p>}
                        {firstReason && <p><span className="font-medium text-ink">Why:</span> {firstReason}</p>}
                        {firstDocument && (
                          <p className="flex items-center gap-1">
                            <FileText className="h-4 w-4 text-gray-400" />
                            <span><span className="font-medium text-ink">Document:</span> {firstDocument}</span>
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-3 text-right">
                      <button
                        type="button"
                        onClick={() => toggleSaved(scheme)}
                        className="cursor-pointer rounded-full p-2 text-primary hover:bg-primary-light"
                        title={savedIds.has(schemeId) ? 'Remove saved scheme' : 'Save scheme'}
                      >
                        <Bookmark className={savedIds.has(schemeId) ? 'fill-primary' : ''} size={18} />
                      </button>
                      <div>
                        <div className="mb-1 inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-sm font-bold text-green-700">
                          {match !== undefined ? `${match}%` : 'Open'}
                        </div>
                        <div className="text-xs text-gray-500">Match</div>
                      </div>
                    </div>
                  </div>
                  <Link to={`/scheme/${schemeId}`} className="mt-2 inline-flex text-sm font-medium text-primary transition-colors hover:text-primary-dark">
                    View Details
                  </Link>
                  {officialLink && (
                    <a
                      href={officialLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-4 mt-2 inline-flex text-sm font-medium text-secondary-dark transition-colors hover:text-secondary"
                    >
                      {getSchemeLinkLabel(scheme)}
                    </a>
                  )}
                </motion.div>
              )
            })}

            {!loading && schemes.length === 0 && (
              <div className="rounded-xl2 bg-white p-6 text-sm text-gray-500 shadow-card">
                No schemes match your search. Try removing a filter or using a broader keyword.
              </div>
            )}
          </div>

          {!loading && pagination.totalPages > 1 && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                disabled={!pagination.hasPrevious}
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                className="cursor-pointer rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Previous
              </button>
              {visiblePages.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setPage(item)}
                  className={`cursor-pointer rounded-lg px-3 py-2 text-sm font-medium ${item === pagination.page ? 'bg-primary text-white' : 'border border-gray-200 bg-white text-gray-700'}`}
                >
                  {item}
                </button>
              ))}
              <button
                type="button"
                disabled={!pagination.hasNext}
                onClick={() => setPage((current) => Math.min(pagination.totalPages, current + 1))}
                className="cursor-pointer rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
