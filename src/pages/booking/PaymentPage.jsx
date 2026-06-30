import { CalendarDays, CreditCard, Edit, Landmark, Lock, Mail, Phone, Plane, Smartphone, UserRound, WalletCards } from 'lucide-react'
import { BookingLayout, BookingPanel, FareSummarySidebar } from '../../components/booking/BookingShared'

const paymentMethods = [
  ['Credit / Debit Card', CreditCard],
  ['UPI', Smartphone],
  ['Net Banking', Landmark],
  ['Wallets', WalletCards],
  ['EMI', CreditCard],
]

export default function PaymentPage({ onPay, onPromo }) {
  return (
    <BookingLayout
      activeStep="Payment"
      title="Payment"
      subtitle="Select payment method and complete your booking."
      sidebar={<FareSummarySidebar onPromo={onPromo} showAppliedPromo={false} />}
    >
      <TripPaymentSummary />
      <section>
        <h2 className="mb-4 text-xl font-semibold">Choose a payment method</h2>
        <BookingPanel className="overflow-hidden">
          <div className="grid lg:grid-cols-[230px_1fr]">
            <div className="border-b border-[var(--line)] lg:border-b-0 lg:border-r">
              {paymentMethods.map(([label, Icon], index) => (
                <button key={label} type="button" className={`flex min-h-[64px] w-full items-center gap-4 border-b border-[var(--line)] px-5 text-left text-sm font-semibold ${index === 0 ? 'bg-[var(--blue-400)] text-[var(--primary-blue)]' : ''}`}>
                  <Icon size={20} /> {label}
                </button>
              ))}
            </div>
            <PaymentForm onPay={onPay} />
          </div>
        </BookingPanel>
      </section>
      <PaymentFooter />
    </BookingLayout>
  )
}

function TripPaymentSummary() {
  return (
    <BookingPanel className="p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex gap-4">
          <span className="grid size-14 place-items-center rounded-[var(--radius-sm)] bg-[#173E96] text-sm font-semibold text-white">6E</span>
          <div>
            <p className="text-base font-semibold">IndiGo • 6E 322</p>
            <h2 className="mt-2 text-lg font-semibold">New Delhi (DEL) → Bengaluru (BLR)</h2>
            <div className="mt-4 flex flex-wrap gap-5 text-sm font-medium text-[var(--muted)]">
              <span className="flex items-center gap-2"><CalendarDays size={16} /> Sun, 21 Jun</span>
              <span>10:30 AM - 12:40 PM</span>
              <span className="flex items-center gap-2"><Plane size={16} /> Non-stop</span>
              <span>2h 10m</span>
            </div>
          </div>
        </div>
        <button type="button" className="btn-outline min-h-9 px-4 text-sm">View Details</button>
      </div>
      <div className="mt-5 grid rounded-[var(--radius-md)] border border-[var(--line)] text-sm font-medium md:grid-cols-3">
        <span className="flex items-center gap-3 border-b border-[var(--line)] p-4 md:border-b-0 md:border-r"><UserRound size={17} /> Pratham Raj</span>
        <span className="border-b border-[var(--line)] p-4 md:border-b-0 md:border-r">Adult (1) • Male • 28 Yrs</span>
        <span className="flex items-center gap-3 p-4"><Phone size={17} /> +91 98765 43210</span>
        <span className="flex items-center gap-3 border-t border-[var(--line)] p-4 md:col-span-2"><Mail size={17} /> prathamraj@example.com</span>
        <button type="button" className="flex items-center justify-start gap-2 border-t border-[var(--line)] p-4 font-semibold text-[var(--primary-blue)]"><Edit size={16} /> Edit</button>
      </div>
    </BookingPanel>
  )
}

function PaymentForm({ onPay }) {
  return (
    <div className="grid gap-5 p-6">
      <label className="grid gap-2 text-sm font-semibold">Card Number<div className="relative"><input className="input-box pr-14" defaultValue="1234 5678 9012 3456" /><span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[var(--primary-blue)]">VISA</span></div></label>
      <div className="grid gap-4 md:grid-cols-3">
        <label className="grid gap-2 text-sm font-semibold">Expiry Date<input className="input-box" placeholder="MM / YY" /></label>
        <label className="grid gap-2 text-sm font-semibold">CVV<input className="input-box" placeholder="123" /></label>
        <label className="grid gap-2 text-sm font-semibold">Cardholder Name<input className="input-box" placeholder="Name on Card" /></label>
      </div>
      <div>
        <h3 className="font-semibold">Billing Address</h3>
        <div className="mt-3 grid gap-4 md:grid-cols-3">
          <input className="input-box" defaultValue="110001" />
          <input className="input-box" defaultValue="New Delhi" />
          <select className="input-box"><option>India</option></select>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm font-medium text-[var(--muted)]">
        <label className="flex items-center gap-3"><input type="checkbox" className="size-4 accent-[var(--primary-blue)]" /> Save this card securely for faster payments</label>
        <span className="flex items-center gap-2"><Lock size={15} /> Your card details are 100% secure</span>
      </div>
      <button type="button" className="btn-primary w-full" onClick={onPay}>Proceed To Pay</button>
      <p className="text-center text-xs font-medium text-[var(--muted)]">You will be redirected to your bank to complete the payment.</p>
    </div>
  )
}

function PaymentFooter() {
  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-5 rounded-[var(--radius-md)] bg-white p-5 text-sm font-medium text-[var(--muted)]">
      <p className="font-semibold text-[var(--success)]">AirGo is secured and 100% RBI compliant</p>
      <div className="flex flex-wrap gap-2">
        {['VISA', 'Mastercard', 'RuPay', 'AmEx', 'Net Banking', 'UPI'].map((item) => <span key={item} className="rounded-[var(--radius-xs)] border border-[var(--line)] px-3 py-2 text-xs font-semibold">{item}</span>)}
      </div>
      <p>By proceeding, you agree to our <b className="font-semibold text-[var(--primary-blue)]">Terms of Service</b>.</p>
    </div>
  )
}
