import { useMemo, useState } from 'react'
import BookingReviewModal from './components/booking/BookingReviewModal'
import PaymentSuccessModal from './components/booking/PaymentSuccessModal'
import PromoSuccessModal from './components/booking/PromoSuccessModal'
import Header from './layout/Header'
import Dashboard from './pages/Dashboard'
import DestinationDetail from './pages/DestinationDetail'
import FlightResultsPage from './pages/FlightResults'
import Home from './pages/Home'
import BookingConfirmationPage from './pages/booking/BookingConfirmationPage'
import BookingFlow from './pages/booking/BookingFlow'
import ETicketPage from './pages/booking/ETicketPage'

function App() {
  const [screen, setScreen] = useState('landing')
  const [stage, setStage] = useState('Trip Summary')
  const [modal, setModal] = useState(null)
  const [searchCriteria, setSearchCriteria] = useState(null)
  const [bookingContext, setBookingContext] = useState(null)

  const modalView = useMemo(() => {
    if (modal === 'promo') return <PromoSuccessModal close={() => setModal(null)} />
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
    if (modal === 'success') {
      return <PaymentSuccessModal close={() => { setModal(null); setScreen('confirmation') }} />
    }
    return null
  }, [modal])

  const goToBooking = (context) => {
    setBookingContext(context)
    setStage('Trip Summary')
    setScreen('booking')
  }

  return (
    <div className="page-shell">
      {screen === 'landing' || screen === 'destination' ? <Header onHome={() => setScreen('landing')} /> : null}
      {screen === 'landing' && <Home setScreen={setScreen} setSearchCriteria={setSearchCriteria} />}
      {screen === 'destination' && <DestinationDetail setScreen={setScreen} />}
      {screen === 'results' && <FlightResultsPage setScreen={setScreen} onBook={goToBooking} searchCriteria={searchCriteria} setSearchCriteria={setSearchCriteria} />}
      {screen === 'booking' && <BookingFlow stage={stage} setStage={setStage} openModal={setModal} bookingContext={bookingContext} />}
      {screen === 'confirmation' && <BookingConfirmationPage setScreen={setScreen} bookingContext={bookingContext} />}
      {screen === 'ticket' && <ETicketPage setScreen={setScreen} bookingContext={bookingContext} />}
      {screen === 'dashboard' && <Dashboard />}
      {modalView}
    </div>
  )
}

export default App
