import { Mail, Phone, Plane, UserRound } from 'lucide-react'
import { tripSummary } from '../../data'
import { BookingLayout, BookingPanel, FareSummarySidebar, SectionHeader } from '../../components/booking/BookingShared'

export default function TripTravellerPage({ onContinue, onPromo }) {
  return (
    <BookingLayout
      activeStep="Traveller Details"
      title="Review Trip & Traveller Details"
      subtitle="Please review your selected flight, traveller and contact details."
      sidebar={<FareSummarySidebar onPromo={onPromo} />}
    >
      <TripSummaryBlock />
      <TravellerDetailsBlock />
      <ContactDetailsBlock />
      <div className="flex justify-end">
        <button type="button" className="btn-primary" onClick={onContinue}>Continue</button>
      </div>
    </BookingLayout>
  )
}

function TripSummaryBlock() {
  const legs = [
    { from: 'New Delhi (DEL)', to: 'Bengaluru (BLR)', depart: '22:55', arrive: '01:05', departDate: 'Sun, 21 Jun', arriveDate: 'Mon, 22 Jun', duration: '2h 10m', flight: '6E 322' },
    { from: 'Bengaluru (BLR)', to: 'New Delhi (DEL)', depart: '18:40', arrive: '21:05', departDate: 'Tue, 23 Jun', arriveDate: 'Tue, 23 Jun', duration: '2h 25m', flight: '6E 323' },
  ]

  return (
    <BookingPanel>
      <SectionHeader title="Trip Summary" onEdit={() => {}} />
      <div className="p-5">
        <div className="flex items-center gap-4 text-sm font-medium">
          <span className="grid size-9 place-items-center rounded-[var(--radius-sm)] bg-[#173E96] text-white"><Plane size={17} /></span>
          <span className="font-semibold">{tripSummary.airline}</span>
          <span className="text-[var(--muted)]">{tripSummary.flight}</span>
        </div>
        <div className="mt-5 grid gap-6">
          {legs.map((leg, index) => (
            <div key={leg.flight} className={index ? 'border-t border-dashed border-[var(--line)] pt-6' : ''}>
              <div className="grid items-center gap-4 md:grid-cols-[1fr_120px_1fr]">
                <div>
                  <p className="text-base font-semibold">{leg.from}</p>
                  <p className="mt-4 text-lg font-semibold">{leg.depart}</p>
                  <p className="text-sm font-medium text-[var(--muted)]">{leg.departDate}</p>
                </div>
                <div className="text-center text-sm font-medium text-[var(--muted)]">
                  <span className="font-semibold text-[var(--text-dark)]">→</span>
                  <p className="mt-3">{leg.duration}</p>
                  <p>Non-stop</p>
                </div>
                <div className="text-left md:text-right">
                  <p className="text-base font-semibold">{leg.to}</p>
                  <p className="mt-4 text-lg font-semibold">{leg.arrive}</p>
                  <p className="text-sm font-medium text-[var(--muted)]">{leg.arriveDate}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </BookingPanel>
  )
}

function TravellerDetailsBlock() {
  return (
    <BookingPanel>
      <SectionHeader title="Traveller Details" onEdit={() => {}} />
      <div className="p-5">
        <div className="rounded-[var(--radius-md)] border border-[var(--line)] p-4">
          <div className="flex items-center gap-4">
            <UserRound size={25} />
            <div>
              <p className="text-sm font-medium text-[var(--muted)]">Adult 1</p>
              <p className="font-semibold">Pratham Raj</p>
              <p className="text-sm font-medium text-[var(--muted)]">Male • 28 Yrs</p>
            </div>
          </div>
        </div>
        <button type="button" className="mt-4 text-sm font-semibold text-[var(--primary-blue)]">Add Traveller</button>
      </div>
    </BookingPanel>
  )
}

function ContactDetailsBlock() {
  return (
    <BookingPanel>
      <SectionHeader title="Contact Details" onEdit={() => {}} />
      <div className="grid gap-4 p-5 text-sm font-medium md:grid-cols-2">
        <span className="flex items-center gap-3"><Phone size={18} /> +91 98765 43210</span>
        <span className="flex items-center gap-3"><Mail size={18} /> prathamraj@example.com</span>
      </div>
    </BookingPanel>
  )
}
