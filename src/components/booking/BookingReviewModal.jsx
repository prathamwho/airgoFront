import { Armchair, BriefcaseBusiness, ShieldCheck, UserRound, Utensils, X } from 'lucide-react'

export default function BookingReviewModal({ close, onProceed }) {
  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && close()}>
      <div className="modal-panel max-w-[920px]">
        <div className="p-7">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-3xl font-semibold">Review Your Booking</h2>
            <button type="button" onClick={close} aria-label="Close review"><X size={28} /></button>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-[1fr_250px]">
            <div className="rounded-[var(--radius-md)] border border-[var(--line)] p-5">
              <div className="mb-5 flex items-center gap-3 text-sm font-medium">
                <span className="grid size-8 place-items-center rounded-[var(--radius-xs)] bg-[#173E96] text-white">6E</span>
                <span className="font-semibold">IndiGo</span>
                <span>•</span>
                <span>6E 322</span>
              </div>
              <div className="grid items-center gap-5 md:grid-cols-[1fr_150px_1fr]">
                <div>
                  <p className="text-lg font-semibold">New Delhi (DEL)</p>
                  <p className="mt-3 text-2xl font-semibold">22:55</p>
                  <p className="text-sm font-medium text-[var(--muted)]">Sun, 21 Jun</p>
                </div>
                <div className="text-center text-sm font-medium text-[var(--muted)]">
                  <p>2h 10m</p>
                  <div className="my-2 h-px bg-[var(--line)]" />
                  <p>Non-stop</p>
                </div>
                <div className="md:text-right">
                  <p className="text-lg font-semibold">Bengaluru (BLR)</p>
                  <p className="mt-3 text-2xl font-semibold">01:05</p>
                  <p className="text-sm font-medium text-[var(--muted)]">Mon, 22 Jun</p>
                </div>
              </div>
            </div>

            <div className="rounded-[var(--radius-md)] border border-[var(--line)] p-5">
              <h3 className="flex items-center gap-3 text-lg font-semibold"><UserRound size={21} /> Traveller</h3>
              <p className="mt-5 text-sm font-semibold">Adult 1</p>
              <p className="mt-2 font-semibold">Pratham Raj</p>
              <p className="mt-1 text-sm font-medium text-[var(--muted)]">Male • 28 Yrs</p>
            </div>
          </div>

          <div className="mt-4 grid overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] md:grid-cols-3">
            <ReviewTile icon={<Armchair size={24} />} title="Seat" value="17F" caption="Preferred Seat" />
            <ReviewTile icon={<Utensils size={24} />} title="Meal" value="Veg Meal" caption="Meal Combo" />
            <ReviewTile icon={<BriefcaseBusiness size={24} />} title="Baggage" value="15 Kg" caption="Check-in Baggage" />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-5 border-t border-[var(--line)] bg-[var(--mist)] px-7 py-5">
          <div className="flex items-center gap-4">
            <ShieldCheck className="text-[var(--primary-blue)]" size={28} />
            <div>
              <p className="font-semibold">Secure Booking</p>
              <p className="text-sm font-medium text-[var(--muted)]">Your details are safe with us and won't be shared.</p>
            </div>
          </div>
          <button type="button" className="btn-primary min-w-[230px]" onClick={onProceed}>Proceed To Pay</button>
        </div>
      </div>
    </div>
  )
}

function ReviewTile({ icon, title, value, caption }) {
  return (
    <div className="border-b border-[var(--line)] p-5 md:border-b-0 md:border-r last:md:border-r-0">
      <h3 className="flex items-center gap-3 text-base font-semibold">{icon}{title}</h3>
      <p className="mt-4 text-lg font-semibold">{value}</p>
      <p className="mt-1 text-sm font-medium text-[var(--muted)]">{caption}</p>
    </div>
  )
}
