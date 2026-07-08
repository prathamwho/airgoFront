import { useState } from 'react'
import { CreditCard, Headphones, Percent, Pencil, ShieldCheck, Tag, Undo2 } from 'lucide-react'
import { bookingSteps, tripSummary } from '../../data'

export function BookingStepTrail({ activeStep }) {
  const activeIndex = bookingSteps.indexOf(activeStep)

  return (
    <nav className="flex flex-wrap items-center gap-3 text-xs font-medium text-white/58">
      {bookingSteps.map((step, index) => (
        <span key={step} className="flex items-center gap-3">
          <span className={index <= activeIndex ? 'text-white' : ''}>{step}</span>
          {index < bookingSteps.length - 1 ? <span className="text-white/32">›</span> : null}
        </span>
      ))}
    </nav>
  )
}

export function BookingLayout({ activeStep, title, subtitle, children, sidebar }) {
  return (
    <main className="min-h-screen bg-[var(--mist)] pb-10">
      <div className="booking-top pb-28 pt-7">
        <div className="container-air flex flex-wrap items-start justify-between gap-5">
          <div>
            <h1 className="text-2xl font-semibold tracking-normal">{title}</h1>
            <p className="mt-2 text-sm font-medium text-white/76">{subtitle}</p>
          </div>
          <BookingStepTrail activeStep={activeStep} />
        </div>
      </div>
      <div className="container-air -mt-20 grid items-start gap-5 lg:grid-cols-[1fr_330px]">
        <section className="grid gap-4">{children}</section>
        {sidebar}
      </div>
    </main>
  )
}

export function BookingPanel({ children, className = '' }) {
  return (
    <section className={`rounded-[var(--radius-md)] border border-[var(--line)] bg-white shadow-[var(--shadow-card)] ${className}`}>
      {children}
    </section>
  )
}

export function SectionHeader({ title, onEdit }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] px-5 py-4">
      <h2 className="text-xl font-semibold">{title}</h2>
      {onEdit ? (
        <button type="button" onClick={onEdit} className="flex items-center gap-1.5 text-sm font-medium text-[var(--primary-blue)]">
          <Pencil size={15} /> Edit
        </button>
      ) : null}
    </div>
  )
}

export function InfoBox({ title, text }) {
  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--line)] p-4">
      <h3 className="text-sm font-semibold">{title}</h3>
      <p className="mt-1 text-sm font-medium text-[var(--muted)]">{text}</p>
    </div>
  )
}

export function FareSummarySidebar({ onPromo, showAppliedPromo = true }) {
  const [promoVisible, setPromoVisible] = useState(showAppliedPromo)

  return (
    <aside className="grid h-fit gap-4">
      <BookingPanel className="p-5">
        <h2 className="text-xl font-semibold">Fare Summary</h2>
        <div className="mt-4 grid gap-1">
          <FareLine icon={<CreditCard size={17} />} label="Base Fare" value="EUR 144.21" />
          <FareLine icon={<Tag size={17} />} label="Taxes and Surcharges" value="EUR 11.93" />
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-[var(--line)] pt-5 text-base font-semibold">
          <span>Total Amount</span>
          <span>{tripSummary.total}</span>
        </div>
      </BookingPanel>

      <BookingPanel className="p-5">
        <h3 className="flex items-center gap-2 text-base font-semibold"><Percent size={18} /> Promo Code</h3>
        <div className="mt-4 flex gap-3">
          <input className="input-box min-h-10 text-sm" placeholder="Enter promo code" defaultValue="AGTRIP25" />
          <button type="button" className="btn-primary min-h-10 px-4 text-sm" onClick={onPromo}>Apply</button>
        </div>
        <div className="my-4 flex items-center gap-3 text-xs font-medium text-[var(--muted)]">
          <span className="h-px flex-1 bg-[var(--line)]" />
          or
          <span className="h-px flex-1 bg-[var(--line)]" />
        </div>
        <div className="rounded-[var(--radius-md)] border border-[var(--line)] p-4 text-sm">
          <p className="font-semibold">Have a promocode?</p>
          <p className="mt-1 font-medium text-[var(--muted)]">Apply it and get exclusive discounts.</p>
        </div>
        {promoVisible ? (
          <div className="mt-4 rounded-[var(--radius-md)] border border-[var(--line)] p-4 text-sm">
            <div className="flex items-center justify-between gap-3">
              <span className="font-semibold text-[var(--text-dark)]">AGTRIP25</span>
              <span className="rounded-[var(--radius-xs)] border border-[var(--success)] px-2 py-1 text-xs font-semibold text-[var(--success)]">Applied</span>
            </div>
            <p className="mt-2 font-semibold text-[var(--success)]">You saved EUR 4.69</p>
            <button type="button" className="mt-2 text-sm font-semibold text-[var(--primary-blue)]" onClick={() => setPromoVisible(false)}>Remove</button>
          </div>
        ) : null}
      </BookingPanel>

      <BookingPanel className="grid gap-5 p-5">
        <TrustItem icon={<ShieldCheck size={23} />} title="Safe and Secure Payments" text="Your transaction is 100% secure" />
        <TrustItem icon={<Undo2 size={23} />} title="Easy Cancellations" text="Quick and hassle-free" />
        <TrustItem icon={<Headphones size={23} />} title="24/7 Customer Support" text="We're here to help" />
      </BookingPanel>
    </aside>
  )
}

function FareLine({ icon, label, value }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] py-4 text-sm font-medium">
      <span className="flex items-center gap-3 text-[var(--muted)]">{icon}{label}</span>
      <span className="font-semibold text-[var(--text-dark)]">{value}</span>
    </div>
  )
}

function TrustItem({ icon, title, text }) {
  return (
    <div className="flex gap-3">
      <span className="text-[var(--primary-blue)]">{icon}</span>
      <span>
        <b className="block text-sm font-semibold">{title}</b>
        <small className="mt-1 block text-sm font-medium text-[var(--muted)]">{text}</small>
      </span>
    </div>
  )
}
