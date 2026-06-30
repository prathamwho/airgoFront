import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  CheckCircle2,
  CircleUserRound,
  Download,
  ShieldCheck,
  Sparkles,
  Utensils,
  X,
} from 'lucide-react'
import {
  addOns,
  bookingSteps,
  dashboardItems,
  paymentMethods,
  tripSummary,
} from './data'
import Header from './layout/Header'
import Home from './pages/Home'
import FlightResultsPage from './pages/FlightResults'

function BookingPage({ stage, setStage, openModal }) {
  const stageIndex = bookingSteps.indexOf(stage)
  return (
    <main className="min-h-screen bg-[var(--mist)]">
      <div className="booking-top pb-24 pt-8">
        <div className="container-air flex flex-wrap items-center justify-between gap-4">
          <div><h1 className="text-3xl font-extrabold">Complete your booking</h1><p className="mt-2 font-semibold text-white/70">Enhance your journey with the details from your selected flight.</p></div>
          <StepTrail active={stageIndex} />
        </div>
      </div>
      <div className="container-air -mt-16 grid gap-6 lg:grid-cols-[1fr_330px]">
        <section className="grid gap-6">
          {stage === 'Trip Summary' && <TripSummary onPromo={() => openModal('promo')} onContinue={() => setStage('Traveller Details')} />}
          {stage === 'Traveller Details' && <TravellerDetails onContinue={() => setStage('Seats & Meals')} />}
          {stage === 'Seats & Meals' && <SeatsMeals onContinue={() => setStage('Add-ons')} />}
          {stage === 'Add-ons' && <AddOns onProceed={() => openModal('review')} />}
          {stage === 'Payment' && <PaymentForm onPay={() => openModal('success')} />}
        </section>
        <FareSummary />
      </div>
    </main>
  )
}

function StepTrail({ active }) {
  return (
    <div className="flex flex-wrap gap-3 text-sm font-extrabold text-white/60">
      {bookingSteps.map((step, index) => (
        <span key={step} className={index <= active ? 'text-white' : ''}>{step}{index < bookingSteps.length - 1 ? ' ›' : ''}</span>
      ))}
    </div>
  )
}

function FlightMiniCard() {
  return (
    <div className="panel p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div><h2 className="text-2xl font-extrabold">New Delhi → Bengaluru</h2><p className="mt-2 font-semibold text-[var(--muted)]">Thu, 18 Jun • Non-stop • 2h 10m</p></div>
        <span className="rounded-[var(--radius-xs)] bg-green-100 px-3 py-1 text-xs font-extrabold text-[var(--success)]">CONFIRMED & TICKETED</span>
      </div>
      <div className="mt-6 grid gap-6 border-y border-[var(--line)] py-6 md:grid-cols-[130px_1fr]">
        <div className="grid size-14 place-items-center rounded-[var(--radius-md)] bg-[#173E96] font-extrabold text-white">IndiGo</div>
        <div className="grid gap-8">
          {['22:55 New Delhi (DEL) Indira Gandhi International Airport, Terminal T1', '01:05 Bengaluru (BLR) Kempegowda International Airport, Terminal T1'].map((line) => (
            <div key={line} className="flex gap-4"><span className="mt-2 size-3 rounded-full bg-[var(--primary-blue)]" /><p className="font-extrabold">{line}</p></div>
          ))}
        </div>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <InfoBox title="Cabin Baggage" text="7 kg (1 piece only) / Adult" />
        <InfoBox title="Check-in Baggage" text="15 kg (1 piece only) / Adult" />
      </div>
    </div>
  )
}

function InfoBox({ title, text }) {
  return <div className="rounded-[var(--radius-md)] border border-[var(--line)] p-4"><h3 className="font-extrabold">{title}</h3><p className="mt-1 font-semibold text-[var(--muted)]">{text}</p></div>
}

function TripSummary({ onPromo, onContinue }) {
  return (
    <>
      <FlightMiniCard />
      <div className="panel p-6">
        <h2 className="text-xl font-extrabold">Cancellation & Date Change Policy</h2>
        <div className="mt-5 h-1 rounded-full bg-[var(--danger)]" />
        <div className="mt-4 flex items-center justify-between font-bold"><span>Cancel before (IST)</span><span>18 Jun, 23:55</span></div>
      </div>
      <div className="panel p-6">
        <h2 className="text-xl font-extrabold">Promo Code Section</h2>
        <div className="mt-4 flex gap-3">
          <input className="input-box" placeholder="Enter promo code" defaultValue="AGTRIP25" />
          <button className="btn-primary" onClick={onPromo}>Apply Promo</button>
        </div>
      </div>
      <button className="btn-primary w-fit" onClick={onContinue}>Continue</button>
    </>
  )
}

function TravellerDetails({ onContinue }) {
  return (
    <div className="panel p-6">
      <h2 className="text-2xl font-extrabold">Traveller Details</h2>
      <div className="mt-5 rounded-[var(--radius-md)] bg-[var(--blue-400)] p-4 font-semibold">Log in to view your saved traveller list, unlock amazing deals & much more!</div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <input className="input-box" defaultValue="Pratham" />
        <input className="input-box" defaultValue="Raj" />
        <div className="grid grid-cols-2 overflow-hidden rounded-[var(--radius-sm)] border border-[var(--line)]"><button className="bg-[var(--blue-400)] font-extrabold text-[var(--primary-blue)]">MALE</button><button>FEMALE</button></div>
        <select className="input-box"><option>India (+91)</option></select>
        <input className="input-box" placeholder="Mobile No. (Optional)" />
        <input className="input-box" placeholder="Email (Optional)" />
      </div>
      <h3 className="mt-8 font-extrabold">GST Details</h3>
      <label className="mt-4 flex items-center gap-3 font-bold"><input type="checkbox" className="size-4 accent-[var(--primary-blue)]" /> I have a GST number (Optional)</label>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <select className="input-box"><option>Delhi</option></select>
        <label className="flex items-center gap-3 font-bold"><input type="checkbox" className="size-4 accent-[var(--primary-blue)]" /> Confirm and save billing details to your profile</label>
      </div>
      <button className="btn-primary mt-8" onClick={onContinue}>Continue</button>
    </div>
  )
}

function SeatsMeals({ onContinue }) {
  return (
    <div className="panel p-6">
      <h2 className="text-2xl font-extrabold">Details & Seat Select</h2>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="rounded-[var(--radius-md)] border border-[var(--line)] p-4">
          <h3 className="font-extrabold">Seat Selection</h3>
          <div className="mt-5 grid grid-cols-6 gap-2">
            {Array.from({ length: 36 }).map((_, index) => (
              <button key={index} className={`aspect-square rounded-[var(--radius-xs)] border text-sm font-extrabold ${index === 16 ? 'border-[var(--primary-blue)] bg-[var(--primary-blue)] text-white' : 'border-[var(--line)] bg-[var(--blue-400)]'}`}>
                {index + 1}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-4">
          {['Veg Meal', 'Pre-booked Meal Combo', 'No Meal'].map((meal, index) => (
            <button key={meal} className={`rounded-[var(--radius-md)] border p-4 text-left font-extrabold ${index === 0 ? 'border-[var(--primary-blue)] bg-[var(--blue-400)]' : 'border-[var(--line)]'}`}>
              <Utensils className="mb-3 text-[var(--primary-blue)]" /> {meal}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-6 rounded-[var(--radius-md)] bg-[var(--blue-400)] p-4 font-bold">Selected Add-ons: Seat 17F, Veg Meal</div>
      <button className="btn-primary mt-6" onClick={onContinue}>Continue</button>
    </div>
  )
}

function AddOns({ onProceed }) {
  return (
    <div className="panel p-6">
      <h2 className="text-2xl font-extrabold">Add-ons</h2>
      <p className="mt-2 font-semibold text-[var(--muted)]">Enhance your journey with our exclusive add-ons</p>
      <div className="mt-6 grid gap-4">
        {addOns.map(([title, text, Icon], index) => (
          <label key={title} className="flex items-center gap-4 rounded-[var(--radius-md)] border border-[var(--line)] p-4">
            <input type="radio" name="addon" defaultChecked={index === 2} className="size-5 accent-[var(--primary-blue)]" />
            <span className="icon-tile"><Icon size={20} /></span>
            <span><b>{title}</b><small className="block font-semibold text-[var(--muted)]">{text}</small></span>
          </label>
        ))}
      </div>
      <label className="mt-6 flex items-center gap-3 font-bold"><input type="checkbox" defaultChecked className="size-4 accent-[var(--primary-blue)]" /> I understand and agree to the booking terms.</label>
      <button className="btn-primary mt-6" onClick={onProceed}>Proceed</button>
    </div>
  )
}

function PaymentForm({ onPay }) {
  return (
    <div className="panel p-6">
      <h2 className="text-2xl font-extrabold">Payment</h2>
      <div className="mt-6 grid gap-5 lg:grid-cols-[220px_1fr]">
        <div className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)]">
          {paymentMethods.map(([label, Icon], index) => (
            <button key={label} className={`flex w-full items-center gap-3 border-b border-[var(--line)] px-4 py-5 text-left font-extrabold ${index === 0 ? 'bg-[var(--blue-400)] text-[var(--primary-blue)]' : ''}`}>
              <Icon size={20} /> {label}
            </button>
          ))}
        </div>
        <div className="grid gap-4">
          <input className="input-box" defaultValue="1234 5678 9012 3456" />
          <div className="grid gap-4 md:grid-cols-3"><input className="input-box" placeholder="MM / YY" /><input className="input-box" placeholder="123" /><input className="input-box" placeholder="Name on Card" /></div>
          <h3 className="font-extrabold">Billing Address</h3>
          <div className="grid gap-4 md:grid-cols-3"><input className="input-box" defaultValue="110001" /><input className="input-box" defaultValue="New Delhi" /><select className="input-box"><option>India</option></select></div>
          <label className="flex items-center gap-3 font-bold"><input type="checkbox" className="size-4 accent-[var(--primary-blue)]" /> Save this card securely for faster payments</label>
          <button className="btn-primary" onClick={onPay}>Pay Now</button>
        </div>
      </div>
    </div>
  )
}

function FareSummary() {
  return (
    <aside className="grid h-fit gap-5">
      <div className="panel p-6">
        <h2 className="text-2xl font-extrabold">Fare Summary</h2>
        {['Base Fare EUR 144.21', 'Taxes and Surcharges EUR 11.93'].map((item) => <div key={item} className="flex justify-between border-b border-[var(--line)] py-5 font-bold"><span>{item.slice(0, -10)}</span><span>{item.slice(-10)}</span></div>)}
        <div className="flex justify-between pt-5 text-xl font-extrabold"><span>Total Amount</span><span>{tripSummary.total}</span></div>
      </div>
      <div className="panel p-6">
        <h3 className="font-extrabold">Safe and Secure Payments</h3>
        <p className="mt-2 font-semibold text-[var(--muted)]">Your transaction is 100% secure</p>
      </div>
    </aside>
  )
}


function Modal({ children, close }) {
  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && close()}>
      <div className="modal-panel">{children}</div>
    </div>
  )
}

function PromoSuccess({ close }) {
  return (
    <Modal close={close}>
      <div className="mx-auto max-w-[520px] p-10 text-center">
        <button className="ml-auto block" onClick={close}><X /></button>
        <div className="mx-auto grid size-40 place-items-center rounded-full bg-[var(--blue-400)] text-[var(--primary-blue)]"><Sparkles size={70} /></div>
        <p className="mx-auto mt-6 w-fit rounded-[var(--radius-md)] bg-[var(--blue-400)] px-5 py-3 text-lg font-extrabold text-[var(--primary-blue)]">AGTRIP25 applied!</p>
        <h2 className="mt-5 text-4xl font-extrabold">Smart move, great choice.</h2>
        <p className="mt-3 font-semibold text-[var(--muted)]">You saved more on this booking. Now go make those travel plans happen!</p>
        <button className="btn-outline mt-8 w-full" onClick={close}>Cool, let’s continue</button>
      </div>
    </Modal>
  )
}

function PaymentSuccess({ close }) {
  return (
    <Modal close={close}>
      <div className="mx-auto max-w-[560px] p-10 text-center">
        <CheckCircle2 className="mx-auto text-[var(--success)]" size={90} />
        <h2 className="mt-5 text-4xl font-extrabold">Payment complete</h2>
        <p className="mt-3 font-semibold text-[var(--muted)]">
          Your booking is confirmed. The e-ticket and confirmation email are ready.
        </p>
        <div className="mt-6 grid gap-3 text-left">
          <InfoBox title="Flight Summary" text={tripSummary.route} />
          <InfoBox title="Traveller Summary" text={`${tripSummary.traveller} • Seat ${tripSummary.seat} • ${tripSummary.meal}`} />
        </div>
        <button className="btn-primary mt-8 w-full" onClick={close}>Continue to booking confirmation</button>
      </div>
    </Modal>
  )
}

function ReviewModal({ close, setStage }) {
  return (
    <Modal close={close}>
      <div className="p-7">
        <div className="flex justify-between"><h2 className="text-3xl font-extrabold">Review Your Booking</h2><button onClick={close}><X /></button></div>
        <div className="mt-6 grid gap-4 md:grid-cols-[1fr_280px]">
          <InfoBox title="IndiGo • 6E 322" text="New Delhi (DEL) 22:55 → Bengaluru (BLR) 01:05 • Non-stop" />
          <InfoBox title="Traveller" text="Adult 1 • Pratham Raj • Male • 28 Yrs" />
          <InfoBox title="Seat" text="17F • Preferred Seat" />
          <InfoBox title="Meal" text="Veg Meal • Meal Combo" />
          <InfoBox title="Baggage" text="15 Kg • Check-in Baggage" />
        </div>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-6">
          <p className="flex items-center gap-3 font-bold"><ShieldCheck className="text-[var(--primary-blue)]" /> Secure Booking. Your details are safe with us.</p>
          <button className="btn-primary" onClick={() => { close(); setStage('Payment') }}>Proceed To Pay</button>
        </div>
      </div>
    </Modal>
  )
}

function Confirmation({ setScreen }) {
  return (
    <main className="container-air grid min-h-screen place-items-center py-10">
      <section className="panel max-w-[780px] p-10 text-center">
        <CheckCircle2 className="mx-auto text-[var(--success)]" size={86} />
        <h1 className="mt-5 text-5xl font-extrabold">Booking Successful</h1>
        <p className="mt-3 text-xl font-bold text-[var(--muted)]">Booking Reference MMT6E6433</p>
        <div className="mt-7 grid gap-4 text-left md:grid-cols-2">
          <InfoBox title="Flight Details" text={tripSummary.route} />
          <InfoBox title="Email Sent Confirmation" text="prathamraj@example.com" />
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button className="btn-primary" onClick={() => setScreen('ticket')}><Download size={18} /> Download E-Ticket</button>
          <button className="btn-outline" onClick={() => setScreen('dashboard')}>View Dashboard</button>
        </div>
      </section>
    </main>
  )
}

function ETicket({ setScreen }) {
  return (
    <main className="container-air py-10">
      <section className="mx-auto max-w-[1000px] rounded-[var(--radius-panel)] bg-white p-10 shadow-[var(--shadow-card)]">
        <div className="flex flex-wrap items-start justify-between gap-6 border-b border-[#9EB0CC] pb-8">
          <div className="text-6xl font-extrabold text-[#123F9A]">IndiGo</div>
          <div className="text-right"><h1 className="text-4xl font-extrabold text-[#123F9A]">E-TICKET</h1><p className="mt-2 text-xl">Booking Reference<br /><b className="text-[#123F9A]">MMT6E6433</b></p></div>
        </div>
        {[1, 2].map((leg) => (
          <div key={leg} className="border-b border-[#9EB0CC] py-8">
            <div className="grid gap-8 md:grid-cols-[1fr_250px]">
              <div><p className="text-xl font-extrabold text-[#123F9A]">FLIGHT {leg} OF {leg}</p><h2 className="mt-4 text-4xl font-extrabold">{leg === 1 ? 'New Delhi (DEL) → Bengaluru (BLR)' : 'Bengaluru (BLR) → New Delhi (DEL)'}</h2><p className="mt-4 text-2xl font-bold text-[#123F9A]">IndiGo 6E 32{leg + 1}</p></div>
              <div className="barcode" />
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              <InfoBox title="DEPARTURE" text={leg === 1 ? '10:30 AM • Sun, 21 Jun 2026' : '01:05 PM • Mon, 22 Jun 2026'} />
              <InfoBox title="DURATION" text={leg === 1 ? '2h 10m • Non-stop' : '2h 5m • Non-stop'} />
              <InfoBox title="ARRIVAL" text={leg === 1 ? '12:40 PM • Sun, 21 Jun 2026' : '03:10 PM • Mon, 22 Jun 2026'} />
            </div>
          </div>
        ))}
        <div className="mt-8 grid gap-4 md:grid-cols-5">
          {['Passenger Pratham Raj', 'Type Adult', 'Seat 17F', 'Baggage 15 Kg', 'Meal Veg Meal'].map((item) => <InfoBox key={item} title={item.split(' ')[0]} text={item.split(' ').slice(1).join(' ')} />)}
        </div>
        <div className="mt-8 rounded-[var(--radius-md)] border border-[#9EB0CC] p-5"><b className="text-[#123F9A]">IMPORTANT INFORMATION</b><p className="mt-2">Check-in closes 60 minutes before departure. Please carry a valid photo ID proof for airport security and boarding.</p></div>
        <button className="btn-primary mx-auto mt-8 flex" onClick={() => setScreen('dashboard')}>Saved / Downloaded</button>
      </section>
    </main>
  )
}

function Dashboard() {
  return (
    <main className="container-air py-10">
      <section className="panel p-8">
        <div className="flex flex-wrap items-center justify-between gap-4"><div><h1 className="text-4xl font-extrabold">User Dashboard</h1><p className="mt-2 font-semibold text-[var(--muted)]">Upcoming trips, bookings, travellers, wallet, rewards, coupons and profile settings.</p></div><CircleUserRound className="text-[var(--primary-blue)]" size={64} /></div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {dashboardItems.map(([title, text, Icon]) => <div key={title} className="card p-5"><span className="icon-tile"><Icon size={20} /></span><h2 className="mt-4 text-xl font-extrabold">{title}</h2><p className="mt-2 font-semibold text-[var(--muted)]">{text}</p></div>)}
        </div>
      </section>
    </main>
  )
}

function DestinationDetail({ setScreen }) {
  return (
    <main className="container-air py-8">
      <section className="rounded-[var(--radius-panel)] bg-white p-5 shadow-[var(--shadow-card)]">
        <div className="destination-hero min-h-[460px] rounded-[var(--radius-xl)] p-8 text-white">
          <button className="btn-outline" onClick={() => setScreen('landing')}><ArrowLeft size={18} /> Back</button>
          <div className="mt-24 max-w-[560px]">
            <span className="rounded-[var(--radius-pill)] bg-[rgba(254,191,9,0.2)] px-4 py-2 text-sm font-extrabold text-[var(--accent-yellow)]">Popular destination</span>
            <h1 className="mt-5 text-6xl font-extrabold">Paris, France</h1>
            <p className="mt-4 text-xl font-semibold">Culture, food, shopping, historic streets and bright flight routes from AirGlobe partners.</p>
          </div>
        </div>
      </section>
    </main>
  )
}

function App() {
  const [screen, setScreen] = useState('landing')
  const [stage, setStage] = useState('Trip Summary')
  const [modal, setModal] = useState(null)
  const modalView = useMemo(() => {
    if (modal === 'promo') return <PromoSuccess close={() => setModal(null)} />
    if (modal === 'review') return <ReviewModal close={() => setModal(null)} setStage={setStage} />
    if (modal === 'success') return <PaymentSuccess close={() => { setModal(null); setScreen('confirmation') }} />
    return null
  }, [modal])

  return (
    <div className="page-shell">
      {screen === 'landing' || screen === 'destination' ? <Header onHome={() => setScreen('landing')} /> : null}
      {screen === 'landing' && <Home setScreen={setScreen} />}
      {screen === 'destination' && <DestinationDetail setScreen={setScreen} />}
      {screen === 'results' && <FlightResultsPage setScreen={setScreen} openModal={setModal} />}
      {screen === 'booking' && <BookingPage stage={stage} setStage={setStage} openModal={setModal} />}
      {screen === 'confirmation' && <Confirmation setScreen={setScreen} />}
      {screen === 'ticket' && <ETicket setScreen={setScreen} />}
      {screen === 'dashboard' && <Dashboard />}
      {modalView}
    </div>
  )
}

export default App
