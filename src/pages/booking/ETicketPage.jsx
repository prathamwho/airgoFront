import { CalendarDays, Luggage, Plane, Utensils, UserRound } from 'lucide-react'
import { InfoBox } from '../../components/booking/BookingShared'

export default function ETicketPage({ setScreen }) {
  return (
    <main className="min-h-screen bg-[var(--mist)] py-10">
      <section className="container-air">
        <div className="mx-auto max-w-[1000px] rounded-[var(--radius-panel)] bg-white p-8 shadow-[var(--shadow-card)]">
          <div className="flex flex-wrap items-start justify-between gap-6 border-b border-[#9EB0CC] pb-8">
            <div>
              <div className="text-5xl font-semibold text-[#123F9A]">AirGo</div>
              <p className="mt-3 text-sm font-medium text-[var(--muted)]">Passenger e-ticket and itinerary receipt</p>
            </div>
            <div className="text-right">
              <h1 className="text-4xl font-semibold text-[#123F9A]">E-TICKET</h1>
              <p className="mt-2 text-lg font-medium">Booking Reference<br /><b className="font-semibold text-[#123F9A]">MMT6E6433</b></p>
            </div>
          </div>

          {[1, 2].map((leg) => (
            <FlightLeg key={leg} leg={leg} />
          ))}

          <div className="mt-8 grid gap-4 md:grid-cols-5">
            <InfoBox title="Passenger" text="Pratham Raj" />
            <InfoBox title="Type" text="Adult" />
            <InfoBox title="Seat" text="17F" />
            <InfoBox title="Baggage" text="15 Kg" />
            <InfoBox title="Meal" text="Veg Meal" />
          </div>

          <div className="mt-8 rounded-[var(--radius-md)] border border-[#9EB0CC] p-5">
            <b className="font-semibold text-[#123F9A]">Important Travel Notes</b>
            <p className="mt-2 text-sm font-medium text-[var(--muted)]">Check-in closes 60 minutes before departure. Please carry a valid photo ID proof for airport security and boarding.</p>
          </div>

          <button type="button" className="btn-primary mx-auto mt-8 flex" onClick={() => setScreen('dashboard')}>Saved / Downloaded</button>
        </div>
      </section>
    </main>
  )
}

function FlightLeg({ leg }) {
  const outbound = leg === 1
  return (
    <div className="border-b border-[#9EB0CC] py-8">
      <div className="grid gap-8 md:grid-cols-[1fr_250px]">
        <div>
          <p className="text-lg font-semibold text-[#123F9A]">Flight {leg} of 2</p>
          <h2 className="mt-4 text-3xl font-semibold">{outbound ? 'New Delhi (DEL) → Bengaluru (BLR)' : 'Bengaluru (BLR) → New Delhi (DEL)'}</h2>
          <p className="mt-4 text-xl font-semibold text-[#123F9A]">IndiGo 6E {outbound ? '322' : '323'}</p>
        </div>
        <div className="grid place-items-center rounded-[var(--radius-md)] border border-[var(--line)] p-5">
          <div className="barcode w-full" />
          <p className="mt-3 text-xs font-medium text-[var(--muted)]">Boarding barcode</p>
        </div>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-4">
        <InfoBox title="Departure" text={outbound ? '22:55 - Sun, 21 Jun 2026' : '18:40 - Tue, 23 Jun 2026'} />
        <InfoBox title="Arrival" text={outbound ? '01:05 - Mon, 22 Jun 2026' : '21:05 - Tue, 23 Jun 2026'} />
        <InfoBox title="Duration" text={outbound ? '2h 10m - Non-stop' : '2h 25m - Non-stop'} />
        <InfoBox title="Terminal" text={outbound ? 'DEL T1 - BLR T1' : 'BLR T1 - DEL T1'} />
      </div>
      <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium text-[var(--muted)]">
        <span className="flex items-center gap-2"><UserRound size={16} /> Pratham Raj</span>
        <span className="flex items-center gap-2"><CalendarDays size={16} /> {outbound ? 'Sun, 21 Jun' : 'Tue, 23 Jun'}</span>
        <span className="flex items-center gap-2"><Plane size={16} /> Non-stop</span>
        <span className="flex items-center gap-2"><Luggage size={16} /> 15 Kg</span>
        <span className="flex items-center gap-2"><Utensils size={16} /> Veg Meal</span>
      </div>
    </div>
  )
}
