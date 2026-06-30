import { CircleUserRound } from 'lucide-react'
import { dashboardItems } from '../data'

export default function Dashboard() {
  return (
    <main className="container-air py-10">
      <section className="panel p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-semibold">User Dashboard</h1>
            <p className="mt-2 font-medium text-[var(--muted)]">Upcoming trips, bookings, travellers, wallet, rewards, coupons and profile settings.</p>
          </div>
          <CircleUserRound className="text-[var(--primary-blue)]" size={64} />
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {dashboardItems.map(([title, text, Icon]) => (
            <div key={title} className="card p-5">
              <span className="icon-tile"><Icon size={20} /></span>
              <h2 className="mt-4 text-xl font-semibold">{title}</h2>
              <p className="mt-2 font-medium text-[var(--muted)]">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
