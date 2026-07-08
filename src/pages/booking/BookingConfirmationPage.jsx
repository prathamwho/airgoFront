import { Armchair, CalendarDays, Check, Download, Headphones, Info, Luggage, Plane, RefreshCw, UserRound, Utensils } from 'lucide-react'
import { useEffect, useState } from 'react'
import { bookingApi } from '../../services/api'

export default function BookingConfirmationPage({ setScreen, bookingContext }) {
  const [confirmation, setConfirmation] = useState(null)
  const bookingId = bookingContext?.bookingId || 'booking_1'

  useEffect(() => {
    let isActive = true
    bookingApi.getConfirmation(bookingId)
      .then((response) => {
        if (isActive) setConfirmation(response)
      })
      .catch(() => {
        if (isActive) setConfirmation(null)
      })
    return () => {
      isActive = false
    }
  }, [bookingId])

  const bookingReference = confirmation?.bookingReference || 'MMT6E6433'
  const email = confirmation?.confirmationSentTo?.email || 'prathamraj@example.com'
  const phone = confirmation?.confirmationSentTo?.phone || '+91 98765 43210'

  return (
    <main className="min-h-screen bg-[var(--mist)] pb-16">
      <div className="h-[86px] bg-[#062B59]" />
      <section className="container-air">
        <div className="py-20 text-center">
          <SuccessMark />
          <h1 className="mt-8 text-4xl font-semibold">Booking Confirmed!</h1>
          <p className="mt-4 text-base font-medium text-[var(--muted)]">Thank you for booking with us. Your trip is all set and confirmed.</p>
          <div className="mx-auto mt-10 max-w-[680px] rounded-[var(--radius-md)] bg-white px-8 py-8 shadow-[var(--shadow-card)]">
            <p className="text-sm font-semibold uppercase tracking-wide text-[var(--muted)]">Booking Reference</p>
            <div className="mx-auto mt-4 w-fit rounded-[var(--radius-sm)] border-2 border-dashed border-[var(--primary-blue)] px-10 py-4 text-3xl font-semibold text-[var(--primary-blue)]">{bookingReference}</div>
            <p className="mt-6 text-base font-medium text-[var(--muted)]">
              A booking confirmation has been sent to <b className="font-semibold text-[var(--text-dark)]">{email}</b> and <b className="font-semibold text-[var(--text-dark)]">{phone}</b>
            </p>
          </div>
        </div>

        <section className="mx-auto max-w-[980px] rounded-[var(--radius-md)] bg-white p-7 shadow-[var(--shadow-card)]">
          <FlightSummaryCard confirmation={confirmation} />
          <InfoBanner />
          <AppAccessCard />
          <ManageBookingActions />
          <div className="mt-10 flex flex-wrap justify-center gap-6">
            <button type="button" className="btn-primary min-w-[300px]" onClick={() => setScreen('ticket')}><Download size={20} /> Download Ticket</button>
            <button type="button" className="btn-outline min-w-[300px]" onClick={() => setScreen('dashboard')}>Go To My Bookings</button>
          </div>
        </section>
      </section>
    </main>
  )
}

function SuccessMark() {
  return (
    <div className="relative mx-auto grid size-28 place-items-center">
      <span className="absolute inset-0 rounded-full bg-[rgba(40,183,123,0.12)]" />
      <span className="absolute inset-4 rounded-full bg-[rgba(40,183,123,0.18)]" />
      <span className="relative grid size-18 place-items-center rounded-full bg-[var(--success)] text-white shadow-[0_20px_45px_rgba(40,183,123,0.28)]">
        <Check size={48} strokeWidth={3} />
      </span>
      <span className="absolute -left-9 top-8 size-3 rotate-45 bg-[var(--primary-blue)]" />
      <span className="absolute -right-7 top-4 size-2 rounded-full bg-[var(--success)]" />
      <span className="absolute -right-14 top-11 size-3 rotate-45 bg-[var(--blue-800)]" />
      <span className="absolute -left-4 -top-1 size-2 rounded-full bg-[var(--success)]" />
    </div>
  )
}

function FlightSummaryCard({ confirmation }) {
  const trip = confirmation?.trip
  const traveller = confirmation?.traveller
  const selections = confirmation?.selections
  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-5">
        <div className="flex gap-5">
          <span className="grid size-16 place-items-center rounded-[var(--radius-sm)] bg-[#173E96] text-lg font-semibold text-white">6E</span>
          <div>
            <p className="text-xl font-semibold">{trip?.airline || 'IndiGo'} - {trip?.flightNumber || '6E 322'}</p>
            <h2 className="mt-3 text-2xl font-semibold">{trip?.route || 'New Delhi (DEL) -> Bengaluru (BLR)'}</h2>
            <div className="mt-5 flex flex-wrap gap-6 text-sm font-medium text-[var(--muted)]">
              <span className="flex items-center gap-2"><CalendarDays size={17} /> {trip?.date || 'Sun, 21 Jun'}</span>
              <span>{trip?.time || '10:30 AM - 12:40 PM'}</span>
              <span className="flex items-center gap-2"><Plane size={17} /> {trip?.stops || 'Non-stop'}</span>
              <span>{trip?.duration || '2h 10m'}</span>
            </div>
          </div>
        </div>
        <button type="button" disabled title="Expanded flight detail panel will use backend booking data" className="btn-outline min-h-11 cursor-not-allowed px-5 text-sm opacity-60">View Details</button>
      </div>

      <div className="mt-7 rounded-[var(--radius-md)] border border-[var(--line)] p-5">
        <div className="flex flex-wrap gap-8 border-b border-dashed border-[var(--line)] pb-5 text-sm font-medium">
          <span className="flex items-center gap-3"><UserRound size={22} /> <b className="font-semibold">{traveller?.name || 'Pratham Raj'}</b></span>
          <span>{traveller?.type || 'Adult'} (1)</span>
          <span>{traveller?.gender || 'Male'} - {traveller?.age || 28} Yrs</span>
        </div>
        <div className="grid gap-4 pt-6 md:grid-cols-3">
          <TripMeta icon={<Armchair />} title="Seat" value={selections?.seat || '17F'} text="Preferred Seat" />
          <TripMeta icon={<Utensils />} title="Meal" value={selections?.meal || 'Veg Meal'} text="Meal" />
          <TripMeta icon={<Luggage />} title="Baggage" value={selections?.baggage || '15 Kg'} text="Check-in" />
        </div>
      </div>
    </div>
  )
}

function TripMeta({ icon, title, value, text }) {
  return (
    <div className="flex gap-4 border-b border-[var(--line)] pb-4 md:border-b-0 md:border-r md:pb-0 last:md:border-r-0">
      <span className="text-[var(--text-dark)]">{icon}</span>
      <div>
        <p className="font-semibold">{title}</p>
        <p className="mt-2 text-lg font-semibold">{value}</p>
        <p className="text-sm font-medium text-[var(--muted)]">{text}</p>
      </div>
    </div>
  )
}

function InfoBanner() {
  return (
    <div className="mt-8 flex gap-4 rounded-[var(--radius-sm)] bg-[var(--blue-400)] p-5">
      <Info className="text-[var(--primary-blue)]" />
      <div>
        <p className="font-semibold">Important Information</p>
        <p className="mt-1 text-sm font-medium text-[var(--muted)]">You will receive regular updates about your trip on your email and phone.</p>
      </div>
    </div>
  )
}

function AppAccessCard() {
  return (
    <div className="mt-8 grid items-center gap-6 rounded-[var(--radius-md)] border border-[var(--line)] p-7 md:grid-cols-[160px_1fr_150px]">
      <div className="mx-auto h-28 w-20 rounded-t-[28px] border-4 border-[var(--primary-blue)] border-b-0 bg-white p-5">
        <div className="grid size-10 place-items-center rounded-[var(--radius-md)] bg-red-500 text-sm font-semibold text-white">my</div>
      </div>
      <div>
        <h3 className="text-xl font-semibold">Access your booking anytime, anywhere!</h3>
        <p className="mt-3 text-base font-medium text-[var(--muted)]">Download the AirGo app</p>
        <button type="button" disabled title="Mobile app link is not available yet" className="mt-4 cursor-not-allowed font-semibold text-[var(--primary-blue)] opacity-60">Download App →</button>
      </div>
      <div className="grid aspect-square place-items-center rounded-[var(--radius-sm)] border border-[var(--line)] bg-white">
        <div className="barcode h-24 w-24" />
      </div>
    </div>
  )
}

function ManageBookingActions() {
  const actions = [
    ['View / Modify', 'Make changes to your trip', CalendarDays],
    ['Add-ons', 'Add meals, seats & more', UserRound],
    ['Cancellation', 'Cancel your booking easily', RefreshCw],
    ['Support', '24/7 customer support', Headphones],
  ]

  return (
    <div className="mt-9 text-center">
      <h2 className="text-xl font-semibold">Manage your booking with ease</h2>
      <div className="mt-7 grid gap-5 md:grid-cols-4">
        {actions.map(([title, text, Icon]) => (
          <div key={title} className="border-b border-[var(--line)] pb-5 md:border-b-0 md:border-r md:pb-0 last:md:border-r-0">
            <Icon className="mx-auto" size={34} />
            <p className="mt-4 font-semibold">{title}</p>
            <p className="mt-2 text-sm font-medium text-[var(--muted)]">{text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
