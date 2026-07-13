import { FormEvent, useEffect, useState } from 'react'
import { Briefcase, HeartHandshake, IndianRupee, Mail, MapPin, Shield, Sparkles, User } from 'lucide-react'
import Sidebar from '../components/layout/Sidebar'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { getProfileRequest, updateProfileRequest } from '../lib/api'
import type { UserProfile } from '../types'

export default function ProfilePage() {
  const { user, updateUser } = useAuth()
  const { showToast } = useToast()
  const [loadingProfile, setLoadingProfile] = useState(true)
  const [saving, setSaving] = useState(false)
  const [profile, setProfile] = useState<UserProfile>({})

  useEffect(() => {
    setProfile(user?.profile || {})
  }, [user])

  useEffect(() => {
    let mounted = true

    getProfileRequest()
      .then((currentUser) => {
        if (!mounted) return
        const fallbackUser = user || { id: '', name: '', email: '' }
        updateUser({
          ...fallbackUser,
          ...currentUser,
          id: currentUser.id || fallbackUser.id,
          name: currentUser.name || fallbackUser.name,
          email: currentUser.email || fallbackUser.email,
          profile: currentUser.profile || {},
        })
        setProfile(currentUser.profile || {})
      })
      .catch((error) => {
        if (!mounted) return
        showToast(error instanceof Error ? error.message : 'Could not load profile.', 'error')
      })
      .finally(() => {
        if (mounted) setLoadingProfile(false)
      })

    return () => {
      mounted = false
    }
  }, [])

  const setField = <K extends keyof UserProfile>(key: K, value: UserProfile[K]) => {
    setProfile((current) => ({ ...current, [key]: value }))
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setSaving(true)

    try {
      const updatedUser = await updateProfileRequest(profile)
      const fallbackUser = user || { id: '', name: '', email: '' }
      updateUser({
        ...fallbackUser,
        ...updatedUser,
        id: updatedUser.id || fallbackUser.id,
        name: updatedUser.name || fallbackUser.name,
        email: updatedUser.email || fallbackUser.email,
        profile: updatedUser.profile || profile,
      })
      showToast('Profile saved successfully.', 'success')
    } catch (error) {
      showToast(
        error instanceof Error
          ? error.message
          : 'Profile update is not available yet. Please add the backend endpoint.',
        'error',
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-64px)] bg-surface">
      <Sidebar />
      <main className="section-shell flex-1 !max-w-none py-10">
        <div className="mb-8">
          <p className="eyebrow mb-2">Profile</p>
          <h1 className="text-2xl font-bold md:text-3xl">Your account</h1>
        </div>

        <Card className="max-w-3xl">
          <div className="mb-8 flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
              <User size={22} />
            </span>
            <div>
              <h2 className="font-display text-lg font-bold text-ink">{user?.name}</h2>
              <p className="mt-1 text-sm text-slate-500">Manage your Scheme Setu AI identity.</p>
            </div>
          </div>

          <div className="mb-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                <Mail size={16} /> Email
              </div>
              <p className="text-sm text-slate-600">{user?.email}</p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                <Shield size={16} /> Role
              </div>
              <p className="text-sm capitalize text-slate-600">{user?.role || 'user'}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
            <Input
              label="Age"
              type="number"
              min={0}
              value={profile.age ?? ''}
              onChange={(event) => setField('age', event.target.value ? Number(event.target.value) : undefined)}
              icon={<User size={16} />}
            />
            <Input
              label="Annual income"
              type="number"
              min={0}
              value={profile.income ?? ''}
              onChange={(event) => setField('income', event.target.value ? Number(event.target.value) : undefined)}
              icon={<IndianRupee size={16} />}
            />
            <div className="w-full">
              <label htmlFor="gender" className="mb-1.5 block text-sm font-medium text-ink">
                Gender
              </label>
              <select
                id="gender"
                value={profile.gender || ''}
                onChange={(event) => setField('gender', event.target.value ? event.target.value as UserProfile['gender'] : undefined)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-ink transition-colors focus:border-primary focus:ring-2 focus:ring-primary-light"
              >
                <option value="">Select gender</option>
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
              </select>
            </div>
            <Input
              label="Caste"
              value={profile.caste || ''}
              onChange={(event) => setField('caste', event.target.value)}
              icon={<HeartHandshake size={16} />}
              placeholder="SC, ST, SEBC, OBC, General"
            />
            <Input
              label="Occupation"
              value={profile.occupation || ''}
              onChange={(event) => setField('occupation', event.target.value)}
              icon={<Briefcase size={16} />}
            />
            <Input
              label="Education"
              value={profile.education || ''}
              onChange={(event) => setField('education', event.target.value)}
              icon={<User size={16} />}
            />
            <Input
              label="State"
              value={profile.state || ''}
              onChange={(event) => setField('state', event.target.value)}
              icon={<MapPin size={16} />}
            />
            <Input
              label="District"
              value={profile.district || ''}
              onChange={(event) => setField('district', event.target.value)}
              icon={<MapPin size={16} />}
            />

            <div className="sm:col-span-2 grid gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 sm:grid-cols-3">
              <div className="sm:col-span-3 flex items-center gap-2 text-sm font-semibold text-slate-700">
                <User size={16} /> Categories
              </div>
              {[
                { label: 'Student', key: 'isStudent' as const },
                { label: 'Farmer', key: 'isFarmer' as const },
                { label: 'Widow', key: 'isWidow' as const },
                { label: 'Disability', key: 'hasDisability' as const },
                { label: 'Senior Citizen', key: 'isSeniorCitizen' as const },
                { label: 'Business Owner', key: 'isBusinessOwner' as const },
                { label: 'BPL Status', key: 'bplStatus' as const },
                { label: 'Minority Status', key: 'minority' as const },
              ].map((item) => (
                <label key={item.key} className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
                  <input
                    type="checkbox"
                    checked={Boolean(profile[item.key])}
                    onChange={(event) => setField(item.key, event.target.checked)}
                    className="cursor-pointer rounded border-slate-300 text-primary focus:ring-primary-light"
                  />
                  {item.label}
                </label>
              ))}
            </div>

            <div className="sm:col-span-2 grid gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 sm:grid-cols-3">
              <div className="sm:col-span-3 flex items-center gap-2 text-sm font-semibold text-slate-700">
                <Sparkles size={16} /> Interests
              </div>
              {[
                { label: 'Startup Interest', key: 'startupInterest' as const },
                { label: 'Loan Interest', key: 'loanInterest' as const },
                { label: 'Scholarship Interest', key: 'scholarshipInterest' as const },
                { label: 'Housing Interest', key: 'housingInterest' as const },
                { label: 'Healthcare Interest', key: 'healthcareInterest' as const },
                { label: 'Pension Interest', key: 'pensionInterest' as const },
              ].map((item) => (
                <label key={item.key} className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
                  <input
                    type="checkbox"
                    checked={Boolean(profile[item.key])}
                    onChange={(event) => setField(item.key, event.target.checked)}
                    className="cursor-pointer rounded border-slate-300 text-primary focus:ring-primary-light"
                  />
                  {item.label}
                </label>
              ))}
            </div>

            <div className="flex justify-end sm:col-span-2">
              <Button type="submit" isLoading={saving} disabled={loadingProfile}>
                Save profile
              </Button>
            </div>
          </form>
        </Card>
      </main>
    </div>
  )
}
