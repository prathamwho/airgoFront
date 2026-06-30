import { useMemo, useState } from 'react'
import { ArrowLeft, CheckCircle2, CircleUserRound, Sparkles, X } from 'lucide-react'
import { dashboardItems, tripSummary } from './data'
import BookingReviewModal from './components/booking/BookingReviewModal'
import { InfoBox } from './components/booking/BookingShared'
import Header from './layout/Header'
import FlightResultsPage from './pages/FlightResults'
import Home from './pages/Home'
import AddOnsPage from './pages/booking/AddOnsPage'
import BookingConfirmationPage from './pages/booking/BookingConfirmationPage'
import ETicketPage from './pages/booking/ETicketPage'
import PaymentPage from './pages/booking/PaymentPage'
import SeatsMealsPage from './pages/booking/SeatsMealsPage'
import TripTravellerPage from './pages/booking/TripTravellerPage'

function BookingPage({ stage, setStage, openModal }) {
  if (stage === 'Trip Summary' || stage === 'Traveller Details') {
    return <TripTravellerPage onPromo={() => openModal('promo')} onContinue={() => setStage('Seats & Meals')} />
  }

  if (stage === 'Seats & Meals') {
    return <SeatsMealsPage onPromo={() => openModal('promo')} onContinue={() => setStage('Add-ons')} />
  }

  if (stage === 'Add-ons') {
    return <AddOnsPage onPromo={() => openModal('promo')} onProceed={() => openModal('review')} />
  }

  return <PaymentPage onPromo={() => openModal('promo')} onPay={() => openModal('success')} />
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
        <button type="button" className="ml-auto block" onClick={close}><X /></button>
        <div className="mx-auto grid size-40 place-items-center rounded-full bg-[var(--blue-400)] text-[var(--primary-blue)]"><Sparkles size={70} /></div>
        <p className="mx-auto mt-6 w-fit rounded-[var(--radius-md)] bg-[var(--blue-400)] px-5 py-3 text-lg font-semibold text-[var(--primary-blue)]">AGTRIP25 applied!</p>
        <h2 className="mt-5 text-4xl font-semibold">Smart move, great choice.</h2>
        <p className="mt-3 font-medium text-[var(--muted)]">You saved more on this booking. Now go make those travel plans happen.</p>
        <button type="button" className="btn-outline mt-8 w-full" onClick={close}>Cool, continue</button>
      </div>
    </Modal>
  )
}

function PaymentSuccess({ close }) {
  return (
    <Modal close={close}>
      <div className="mx-auto max-w-[560px] p-10 text-center">
        <CheckCircle2 className="mx-auto text-[var(--success)]" size={90} />
        <h2 className="mt-5 text-4xl font-semibold">Payment complete</h2>
        <p className="mt-3 font-medium text-[var(--muted)]">
          Your booking is confirmed. The e-ticket and confirmation email are ready.
        </p>
        <div className="mt-6 grid gap-3 text-left">
          <InfoBox title="Flight Summary" text="New Delhi (DEL) -> Bengaluru (BLR)" />
          <InfoBox title="Traveller Summary" text={`${tripSummary.traveller} - Seat ${tripSummary.seat} - ${tripSummary.meal}`} />
        </div>
        <button type="button" className="btn-primary mt-8 w-full" onClick={close}>Continue to booking confirmation</button>
      </div>
    </Modal>
  )
}

function Dashboard() {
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
          {dashboardItems.map(([title, text, Icon]) => (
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

function DestinationDetail({ setScreen }) {
  return (
    <main className="container-air py-8">
      <section className="rounded-[var(--radius-panel)] bg-white p-5 shadow-[var(--shadow-card)]">
        <div className="destination-hero min-h-[460px] rounded-[var(--radius-xl)] p-8 text-white">
          <button type="button" className="btn-outline" onClick={() => setScreen('landing')}><ArrowLeft size={18} /> Back</button>
          <div className="mt-24 max-w-[560px]">
            <span className="rounded-[var(--radius-pill)] bg-[rgba(254,191,9,0.2)] px-4 py-2 text-sm font-semibold text-[var(--accent-yellow)]">Popular destination</span>
            <h1 className="mt-5 text-6xl font-semibold">Paris, France</h1>
            <p className="mt-4 text-xl font-medium">Culture, food, shopping, historic streets and bright flight routes from AirGlobe partners.</p>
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
    if (modal === 'review') {
      return (
        <BookingReviewModal
          close={() => setModal(null)}
          onProceed={() => {
            setModal(null)
            setStage('Payment')
          }}
        />
      )
    }
    if (modal === 'success') return <PaymentSuccess close={() => { setModal(null); setScreen('confirmation') }} />
    return null
  }, [modal])

  const goToBooking = () => {
    setStage('Trip Summary')
    setScreen('booking')
  }

  return (
    <div className="page-shell">
      {screen === 'landing' || screen === 'destination' ? <Header onHome={() => setScreen('landing')} /> : null}
      {screen === 'landing' && <Home setScreen={setScreen} />}
      {screen === 'destination' && <DestinationDetail setScreen={setScreen} />}
      {screen === 'results' && <FlightResultsPage setScreen={setScreen} onBook={goToBooking} />}
      {screen === 'booking' && <BookingPage stage={stage} setStage={setStage} openModal={setModal} />}
      {screen === 'confirmation' && <BookingConfirmationPage setScreen={setScreen} />}
      {screen === 'ticket' && <ETicketPage setScreen={setScreen} />}
      {screen === 'dashboard' && <Dashboard />}
      {modalView}
    </div>
  )
}

export default App
