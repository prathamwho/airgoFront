import { Armchair, BriefcaseBusiness, ChevronDown, Info, ShieldCheck, Utensils } from 'lucide-react'
import { BookingLayout, BookingPanel, FareSummarySidebar } from '../../components/booking/BookingShared'

export default function AddOnsPage({ onProceed, onPromo }) {
  return (
    <BookingLayout
      activeStep="Add-ons"
      title="Add-ons"
      subtitle="Enhance your journey with our exclusive add-ons."
      sidebar={<FareSummarySidebar onPromo={onPromo} />}
    >
      <AddOnSection icon={<BriefcaseBusiness />} title="Baggage Add-ons" note="Avoid airport hassle and save more by pre-booking extra baggage.">
        <FlightAddOn route="New Delhi (DEL) → Bengaluru (BLR)" date="Sun, 21 Jun • IndiGo 6E 322" title="Extra Check-in Baggage" detail="15 kg" price="EUR 14.24" />
        <FlightAddOn route="Bengaluru (BLR) → New Delhi (DEL)" date="Tue, 23 Jun • IndiGo 6E 323" title="Extra Check-in Baggage" detail="15 kg" price="EUR 14.24" />
      </AddOnSection>

      <AddOnSection icon={<Armchair />} title="Seat Add-ons" note="Choose your preferred seat and travel in comfort.">
        <SeatAddOnGroup route="New Delhi (DEL) → Bengaluru (BLR)" />
        <SeatAddOnGroup route="Bengaluru (BLR) → New Delhi (DEL)" />
      </AddOnSection>

      <AddOnSection icon={<ShieldCheck />} title="Travel Protection" note="Travel with peace of mind. We've got you covered.">
        <FlightAddOn title="Travel Guard Plus" detail="Trip cancellation, medical emergency & baggage protection" price="EUR 9.12" recommended />
      </AddOnSection>

      <AddOnSection icon={<Utensils />} title="Meal Add-ons" note="Pre-book your meal and enjoy a delightful journey.">
        <FlightAddOn title="Meal Combo" detail="Veg / Non-veg options available" price="From EUR 6.66" />
      </AddOnSection>

      <BookingPanel className="p-5">
        <label className="flex items-start gap-3 text-sm font-medium text-[var(--muted)]">
          <input type="checkbox" defaultChecked className="mt-0.5 size-4 accent-[var(--primary-blue)]" />
          <span>I understand and agree with the <b className="font-semibold text-[var(--primary-blue)]">Fare Rules</b>, the <b className="font-semibold text-[var(--primary-blue)]">Privacy Policy</b>, the <b className="font-semibold text-[var(--primary-blue)]">User Agreement</b> and <b className="font-semibold text-[var(--primary-blue)]">Terms of Service</b>.</span>
        </label>
        <button type="button" className="btn-primary mt-5 min-w-[220px]" onClick={onProceed}>Proceed To Payment</button>
      </BookingPanel>

      <BookingPanel className="flex items-center justify-between p-5">
        <div>
          <h2 className="text-lg font-semibold">Payment</h2>
          <p className="text-sm font-medium text-[var(--muted)]">Select payment method and complete your booking.</p>
        </div>
        <ChevronDown size={20} />
      </BookingPanel>
    </BookingLayout>
  )
}

function AddOnSection({ icon, title, note, children }) {
  return (
    <BookingPanel className="p-5">
      <h2 className="flex items-center gap-4 text-xl font-semibold"><span className="text-[var(--muted)]">{icon}</span>{title}</h2>
      <div className="mt-5 flex items-center gap-3 rounded-[var(--radius-sm)] bg-[var(--blue-400)] px-4 py-3 text-sm font-medium text-[var(--muted)]">
        <Info size={18} className="text-[var(--primary-blue)]" />
        {note}
      </div>
      <div className="mt-5 grid gap-5">{children}</div>
    </BookingPanel>
  )
}

function FlightAddOn({ route, date, title, detail, price, recommended }) {
  return (
    <div>
      {route ? (
        <div className="mb-4">
          <h3 className="text-lg font-semibold">{route}</h3>
          <p className="mt-1 text-sm font-medium text-[var(--muted)]">{date}</p>
        </div>
      ) : null}
      <label className="flex cursor-pointer items-center gap-5 rounded-[var(--radius-md)] border border-[var(--line)] p-4">
        <input type="radio" name={`${title}-${route || detail}`} className="size-5 accent-[var(--primary-blue)]" />
        <span className="icon-tile"><BriefcaseBusiness size={24} /></span>
        <span className="min-w-0 flex-1">
          <b className="block font-semibold">{title}</b>
          <small className="mt-1 block text-sm font-medium text-[var(--muted)]">{detail}</small>
          <small className="mt-1 block text-sm font-semibold text-[var(--success)]">{recommended ? 'Recommended' : 'Save up to 20% vs at airport'}</small>
        </span>
        <span className="text-lg font-semibold">{price}</span>
      </label>
    </div>
  )
}

function SeatAddOnGroup({ route }) {
  const options = [
    ['Standard Seat', 'From EUR 3.55'],
    ['Preferred Seat', 'From EUR 6.20'],
    ['Extra Legroom', 'From EUR 12.00'],
  ]

  return (
    <div>
      <div className="mb-4">
        <h3 className="text-lg font-semibold">{route}</h3>
        <p className="mt-1 text-sm font-medium text-[var(--muted)]">Sun, 21 Jun • IndiGo 6E 322</p>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {options.map(([title, price], index) => (
          <label key={title} className={`relative flex cursor-pointer items-center gap-4 rounded-[var(--radius-md)] border p-4 ${index === 1 ? 'border-[var(--primary-blue)] bg-[var(--blue-400)]' : 'border-[var(--line)]'}`}>
            {index === 1 ? <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-[var(--radius-xs)] bg-[var(--accent-yellow)] px-3 py-1 text-xs font-semibold">Most Popular</span> : null}
            <input type="radio" name={`seat-${route}`} defaultChecked={index === 1} className="size-5 accent-[var(--primary-blue)]" />
            <Armchair className="text-[var(--primary-blue)]" size={34} />
            <span>
              <b className="block font-semibold">{title}</b>
              <small className="text-sm font-medium text-[var(--muted)]">{price}</small>
            </span>
          </label>
        ))}
      </div>
    </div>
  )
}
