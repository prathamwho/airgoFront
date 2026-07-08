import AddOnsPage from './AddOnsPage'
import PaymentPage from './PaymentPage'
import SeatsMealsPage from './SeatsMealsPage'
import TripTravellerPage from './TripTravellerPage'
import { bookingApi } from '../../services/api'

export default function BookingFlow({ stage, setStage, openModal, bookingContext }) {
  const bookingId = bookingContext?.bookingId || 'booking_1'

  const runWithFallback = async (action, fallback) => {
    try {
      await action()
    } catch {
      // Keep the static prototype usable while backend services are offline.
    } finally {
      fallback()
    }
  }

  const continueFromTraveller = () => runWithFallback(
    () => bookingApi.savePassengers(bookingId, {
      passengers: [{ id: 'traveller_1', type: 'adult', firstName: 'Pratham', lastName: 'Raj', gender: 'male', age: 28 }],
      contact: { phoneCountryCode: '+91', phone: '9876543210', email: 'prathamraj@example.com' },
      gst: { enabled: false },
    }),
    () => setStage('Seats & Meals'),
  )

  const continueFromSeats = () => runWithFallback(
    () => bookingApi.saveSelections(bookingId, {
      seats: [{ legId: 'leg_outbound', seatNumber: '17F' }],
      meals: [{ legId: 'leg_outbound', mealId: 'meal_veg' }],
      addOns: [],
    }),
    () => setStage('Add-ons'),
  )

  const proceedFromAddOns = () => runWithFallback(
    () => bookingApi.getAddOns(bookingId),
    () => openModal('review'),
  )

  const payNow = () => runWithFallback(
    async () => {
      const intent = await bookingApi.createPaymentIntent(bookingId)
      await bookingApi.confirmPayment(bookingId, { paymentIntentId: intent.paymentIntentId })
    },
    () => openModal('success'),
  )

  if (stage === 'Trip Summary' || stage === 'Traveller Details') {
    return <TripTravellerPage onPromo={() => openModal('promo')} onContinue={continueFromTraveller} />
  }

  if (stage === 'Seats & Meals') {
    return <SeatsMealsPage onPromo={() => openModal('promo')} onContinue={continueFromSeats} />
  }

  if (stage === 'Add-ons') {
    return <AddOnsPage onPromo={() => openModal('promo')} onProceed={proceedFromAddOns} />
  }

  return <PaymentPage onPromo={() => openModal('promo')} onPay={payNow} />
}
