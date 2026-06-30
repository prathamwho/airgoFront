import { Info, Utensils } from 'lucide-react'
import { BookingLayout, BookingPanel, FareSummarySidebar } from '../../components/booking/BookingShared'

const seatTypes = [
  ['Extra Legroom', 'EUR 12.00', 'bg-purple-400'],
  ['Preferred', 'EUR 8.00', 'bg-blue-500'],
  ['Standard', 'EUR 4.00', 'bg-blue-300'],
  ['Free', '', 'bg-emerald-400'],
  ['Unavailable', '', 'bg-white border border-gray-300'],
  ['Exit Row', '', 'bg-red-400'],
]

const meals = ['Veg Meal', 'Chicken Meal', 'No Meal']

export default function SeatsMealsPage({ onContinue, onPromo }) {
  return (
    <BookingLayout
      activeStep="Seats & Meals"
      title="Confirm Details & Seat Selection"
      subtitle="Choose seats and meals for each leg of your journey."
      sidebar={<FareSummarySidebar onPromo={onPromo} />}
    >
      <section>
        <h2 className="mb-4 text-xl font-semibold">Seats Selection</h2>
        <div className="mb-4 flex items-center gap-3 rounded-[var(--radius-sm)] bg-[var(--blue-400)] px-5 py-4 text-sm font-medium text-[var(--muted)]">
          <Info size={18} className="text-[var(--primary-blue)]" />
          You can select your preferred seats for a comfortable journey.
        </div>
        <SeatLeg title="Outbound" route="New Delhi → Bengaluru" flight="IndiGo 6E 322" time="Sun, 21 Jun • 22:55 - 01:05" selectedSeat="6D" />
        <SeatLeg title="Inbound" route="Bengaluru → New Delhi" flight="IndiGo 6E 323" time="Tue, 23 Jun • 18:40 - 21:05" selectedSeat="7A" />
      </section>
      <MealSelection />
      <div className="rounded-[var(--radius-md)] bg-white p-5 shadow-[var(--shadow-card)]">
        <label className="flex items-start gap-3 text-sm font-medium text-[var(--muted)]">
          <input type="checkbox" defaultChecked className="mt-0.5 size-4 accent-[var(--primary-blue)]" />
          <span>I understand and agree with the <b className="font-semibold text-[var(--primary-blue)]">Fare Rules</b>, the <b className="font-semibold text-[var(--primary-blue)]">Privacy Policy</b>, the <b className="font-semibold text-[var(--primary-blue)]">User Agreement</b> and <b className="font-semibold text-[var(--primary-blue)]">Terms of Service</b>.</span>
        </label>
        <button type="button" className="btn-primary mt-5" onClick={onContinue}>Continue</button>
      </div>
    </BookingLayout>
  )
}

function SeatLeg({ title, route, flight, time, selectedSeat }) {
  return (
    <BookingPanel className="mb-5 p-5">
      <div className="mb-5">
        <h3 className="text-lg font-semibold">{title} • {route}</h3>
        <p className="mt-1 text-sm font-medium text-[var(--muted)]">{flight} • {time}</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[190px_1fr]">
        <SeatLegend />
        <div>
          <SeatMap selectedSeat={selectedSeat} />
          <div className="mt-5 flex items-center gap-3 rounded-[var(--radius-sm)] bg-[var(--blue-400)] px-4 py-3 text-sm font-medium text-[var(--muted)]">
            <Info size={17} className="text-[var(--primary-blue)]" /> Seat selection is available for all travellers.
          </div>
        </div>
      </div>
    </BookingPanel>
  )
}

function SeatLegend() {
  return (
    <div className="h-fit rounded-[var(--radius-sm)] bg-[var(--blue-400)] p-5">
      <div className="grid gap-4">
        {seatTypes.map(([label, price, color]) => (
          <div key={label} className="flex items-center gap-3 text-sm font-medium">
            <span className={`size-5 rounded-[var(--radius-xs)] ${color}`} />
            <span>{label}{price ? <small className="block text-[var(--muted)]">{price}</small> : null}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function SeatMap({ selectedSeat }) {
  const columns = ['A', 'B', 'C', 'D', 'E', 'F']
  const unavailable = new Set(['9A', '9B', '9C', '9D', '9E', '9F', '10A', '10B', '10C', '10D', '10E', '10F'])
  const extra = new Set(['1A', '1B', '1C', '1D', '1E', '1F'])
  const preferred = new Set(['6A', '6B', '6C', '6D', '6E', '6F', '7A', '7B', '7C', '7D', '7E', '7F', '8A', '8B', '8C', '8D', '8E', '8F'])

  return (
    <div className="mx-auto max-w-[460px] rounded-t-full bg-gradient-to-b from-gray-100 to-white px-8 pb-7 pt-14 shadow-inner">
      <div className="mb-4 grid grid-cols-7 text-center text-xs font-semibold text-[var(--muted)]">
        <span />
        {columns.map((column) => <span key={column}>{column}</span>)}
      </div>
      <div className="grid gap-2">
        {Array.from({ length: 10 }).map((_, rowIndex) => {
          const row = rowIndex + 1
          return (
            <div key={row} className="grid grid-cols-7 items-center gap-2 text-center text-xs font-medium text-[var(--muted)]">
              <span>{row}</span>
              {columns.map((column, index) => {
                const seat = `${row}${column}`
                return (
                  <button
                    key={seat}
                    type="button"
                    aria-label={`Seat ${seat}`}
                    className={`aspect-square rounded-[var(--radius-xs)] border text-[0] transition-transform hover:scale-105 ${getSeatClass({ seat, selectedSeat, unavailable, extra, preferred })} ${index === 3 ? 'ml-5' : ''}`}
                  />
                )
              })}
            </div>
          )
        })}
      </div>
    </div>
  )
}

function getSeatClass({ seat, selectedSeat, unavailable, extra, preferred }) {
  if (seat === selectedSeat) return 'border-[var(--primary-blue)] bg-[var(--primary-blue)]'
  if (unavailable.has(seat)) return 'border-gray-300 bg-white bg-[linear-gradient(45deg,transparent_42%,#b5bdcc_44%,#b5bdcc_56%,transparent_58%),linear-gradient(-45deg,transparent_42%,#b5bdcc_44%,#b5bdcc_56%,transparent_58%)]'
  if (extra.has(seat)) return 'border-purple-300 bg-purple-400'
  if (preferred.has(seat)) return 'border-blue-300 bg-blue-400'
  return 'border-emerald-300 bg-emerald-400'
}

function MealSelection() {
  return (
    <BookingPanel className="p-5">
      <h2 className="text-xl font-semibold">Meal Selection</h2>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {meals.map((meal, index) => (
          <button
            key={meal}
            type="button"
            className={`rounded-[var(--radius-md)] border p-4 text-left text-sm font-medium ${index === 0 ? 'border-[var(--primary-blue)] bg-[var(--blue-400)]' : 'border-[var(--line)] bg-white'}`}
          >
            <Utensils className="mb-3 text-[var(--primary-blue)]" size={20} />
            <span className="block font-semibold">{meal}</span>
            <span className="mt-1 block text-[var(--muted)]">{index === 2 ? 'Skip meal for this trip' : 'Included in selected fare'}</span>
          </button>
        ))}
      </div>
      <div className="mt-4 rounded-[var(--radius-sm)] bg-[var(--blue-400)] px-4 py-3 text-sm font-medium text-[var(--muted)]">
        Selected Add-ons: Seat 6D, Seat 7A, Veg Meal
      </div>
    </BookingPanel>
  )
}
