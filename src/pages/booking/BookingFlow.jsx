import AddOnsPage from './AddOnsPage'
import PaymentPage from './PaymentPage'
import SeatsMealsPage from './SeatsMealsPage'
import TripTravellerPage from './TripTravellerPage'

export default function BookingFlow({ stage, setStage, openModal }) {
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
