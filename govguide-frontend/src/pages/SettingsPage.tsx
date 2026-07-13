import { Bell, Shield } from 'lucide-react'
import Sidebar from '../components/layout/Sidebar'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import { useToast } from '../context/ToastContext'

export default function SettingsPage() {
  const { showToast } = useToast()

  return (
    <div className="flex min-h-[calc(100vh-64px)] bg-surface">
      <Sidebar />
      <main className="section-shell flex-1 !max-w-none py-10">
        <div className="mb-8">
          <p className="eyebrow mb-2">Settings</p>
          <h1 className="text-2xl font-bold md:text-3xl">Account preferences</h1>
        </div>

        <Card className="max-w-2xl">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4">
              <div className="flex items-start gap-3">
                <Bell size={18} className="mt-0.5 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-ink">Email notifications</p>
                  <p className="text-xs text-slate-500">Notification controls are coming soon.</p>
                </div>
              </div>
              <Button size="sm" variant="outline" disabled title="Coming soon">
                Coming soon
              </Button>
            </div>

            <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4">
              <div className="flex items-start gap-3">
                <Shield size={18} className="mt-0.5 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-ink">Security settings</p>
                  <p className="text-xs text-slate-500">Password change needs backend support.</p>
                </div>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={() => showToast('Password change endpoint is not available yet.', 'info')}
              >
                Coming soon
              </Button>
            </div>
          </div>
        </Card>
      </main>
    </div>
  )
}
