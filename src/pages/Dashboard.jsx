import { CircleUserRound } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { dashboardItems } from '../data'
import { bookingApi } from '../services/api'

export default function Dashboard() {
  const [dashboard, setDashboard] = useState(null)

  useEffect(() => {
    let isActive = true
    bookingApi.getDashboard()
      .then((response) => {
        if (isActive) setDashboard(response)
      })
      .catch(() => {
        if (isActive) setDashboard(null)
      })
    return () => {
      isActive = false
    }
  }, [])

  const items = useMemo(() => {
    if (!dashboard) return dashboardItems
    return [
      ['Upcoming Trips', dashboard.upcomingTrips?.[0]?.route || 'No upcoming trips', dashboardItems[0][2]],
      ['Booking History', `${dashboard.bookingHistory?.length || 0} booking${dashboard.bookingHistory?.length === 1 ? '' : 's'}`, dashboardItems[1][2]],
      ['Saved Travellers', dashboard.savedTravellers?.[0]?.name || 'No saved travellers', dashboardItems[2][2]],
      ['Wallet', dashboard.wallet?.balance?.formatted || 'EUR 0 balance', dashboardItems[3][2]],
      ['Rewards', `${dashboard.rewards?.points || 0} points`, dashboardItems[4][2]],
      ['Coupons', `${dashboard.coupons?.length || 0} active offers`, dashboardItems[5][2]],
      ['Profile Settings', dashboard.profile?.email || 'Contact and GST details', dashboardItems[6][2]],
    ]
  }, [dashboard])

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
          {items.map(([title, text, Icon]) => (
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
