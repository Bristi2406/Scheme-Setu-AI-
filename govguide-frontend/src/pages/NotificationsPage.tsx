import { Bell } from 'lucide-react'
import Sidebar from '../components/layout/Sidebar'
import Card from '../components/ui/Card'

const notifications = [
  { text: 'A new scheme matching your profile was added: "Namo Saraswati Yojana".', time: '2h ago' },
  { text: 'Application deadline for "iKhedut Tractor Subsidy" is in 12 days.', time: '1d ago' },
]

export default function NotificationsPage() {
  return (
    <div className="flex min-h-[calc(100vh-64px)] bg-surface">
      <Sidebar />
      <main className="section-shell flex-1 !max-w-none py-10">
        <div className="mb-8">
          <p className="eyebrow mb-2">Notifications</p>
          <h1 className="text-2xl font-bold md:text-3xl">Recent updates</h1>
        </div>

        <Card className="max-w-3xl">
          <div className="flex flex-col gap-4">
            {notifications.map((notification, index) => (
              <div key={index} className="flex gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4">
                <Bell size={18} className="mt-0.5 shrink-0 text-primary" />
                <div>
                  <p className="text-sm text-slate-600">{notification.text}</p>
                  <p className="mt-1 font-mono text-[11px] text-slate-400">{notification.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </main>
    </div>
  )
}
