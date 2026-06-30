import {
  BadgePercent,
  Bell,
  CalendarDays,
  Car,
  CircleDollarSign,
  Coffee,
  CreditCard,
  Globe2,
  Headphones,
  Hotel,
  Luggage,
  MapPin,
  Plane,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Tag,
  Ticket,
  UserRound,
  WalletCards,
} from 'lucide-react'

export const airports = [
  { city: 'Delhi', code: 'DEL', airport: 'Indira Gandhi International', country: 'India' },
  { city: 'Paris', code: 'PAR', airport: 'Charles de Gaulle', country: 'France' },
  { city: 'Bengaluru', code: 'BLR', airport: 'Kempegowda International Airport', country: 'India' },
  { city: 'Kochi', code: 'COK', airport: 'Cochin International Airport', country: 'India' },
  { city: 'Mumbai', code: 'BOM', airport: 'Chhatrapati Shivaji Maharaj International Airport', country: 'India' },
  { city: 'Istanbul', code: 'IST', airport: 'Istanbul Airport', country: 'Turkey' },
  { city: 'Doha', code: 'DOH', airport: 'Hamad International Airport', country: 'Qatar' },
]

export const filters = [
  ['Price', 'All prices', Tag],
  ['Departure time', 'Any time', CalendarDays],
  ['Stops', 'All stops', Plane],
  ['Layover', 'Any layover', Bell],
  ['Airlines', 'All airlines', Plane],
  ['Duration', 'Any duration', Headphones],
  ['Baggage', 'Any baggage', Luggage],
]

export const flights = [
  {
    id: 'indigo-6e322-del-cok-001',
    airline: { name: 'IndiGo', logoCode: '6E', color: '#173E96' },
    flightNumber: '6E 322',
    departure: { time: '05:10', airportCode: 'DEL' },
    arrival: { time: '13:20', airportCode: 'COK' },
    duration: 490,
    price: 23936,
    stops: 1,
    layover: ['AMD'],
    baggage: { cabin: '7 kg', checkIn: '15 kg' },
  },
  {
    id: 'indigo-6e618-del-cok-002',
    airline: { name: 'IndiGo', logoCode: '6E', color: '#173E96' },
    flightNumber: '6E 618',
    departure: { time: '06:40', airportCode: 'DEL' },
    arrival: { time: '13:20', airportCode: 'COK' },
    duration: 400,
    price: 23936,
    stops: 1,
    layover: ['AMD'],
    baggage: { cabin: '7 kg', checkIn: '20 kg' },
  },
  {
    id: 'airindia-ai833-del-cok-003',
    airline: { name: 'Air India', logoCode: 'AI', color: '#D71920' },
    flightNumber: 'AI 833',
    departure: { time: '07:30', airportCode: 'DEL' },
    arrival: { time: '13:20', airportCode: 'COK' },
    duration: 350,
    price: 25311,
    stops: 1,
    layover: ['BOM'],
    baggage: { cabin: '7 kg', checkIn: '25 kg' },
  },
  {
    id: 'vistara-uk883-del-cok-004',
    airline: { name: 'Vistara', logoCode: 'UK', color: '#4B1D5F' },
    flightNumber: 'UK 883',
    departure: { time: '08:15', airportCode: 'DEL' },
    arrival: { time: '11:30', airportCode: 'COK' },
    duration: 195,
    price: 29007,
    stops: 0,
    layover: [],
    baggage: { cabin: '7 kg', checkIn: '15 kg' },
  },
  {
    id: 'spicejet-sg891-del-cok-005',
    airline: { name: 'SpiceJet', logoCode: 'SG', color: '#F37021' },
    flightNumber: 'SG 891',
    departure: { time: '09:45', airportCode: 'DEL' },
    arrival: { time: '17:10', airportCode: 'COK' },
    duration: 445,
    price: 21750,
    stops: 1,
    layover: ['HYD'],
    baggage: { cabin: '7 kg', checkIn: '15 kg' },
  },
  {
    id: 'akasa-qp1412-del-cok-006',
    airline: { name: 'Akasa Air', logoCode: 'QP', color: '#5B2C83' },
    flightNumber: 'QP 1412',
    departure: { time: '10:25', airportCode: 'DEL' },
    arrival: { time: '16:40', airportCode: 'COK' },
    duration: 375,
    price: 19900,
    stops: 1,
    layover: ['BLR'],
    baggage: { cabin: '7 kg', checkIn: '15 kg' },
  },
  {
    id: 'airindiaexpress-ix112-del-cok-007',
    airline: { name: 'Air India Express', logoCode: 'IX', color: '#E94B35' },
    flightNumber: 'IX 112',
    departure: { time: '12:00', airportCode: 'DEL' },
    arrival: { time: '15:20', airportCode: 'COK' },
    duration: 200,
    price: 26840,
    stops: 0,
    layover: [],
    baggage: { cabin: '7 kg', checkIn: '20 kg' },
  },
  {
    id: 'indigo-6e475-del-cok-008',
    airline: { name: 'IndiGo', logoCode: '6E', color: '#173E96' },
    flightNumber: '6E 475',
    departure: { time: '14:35', airportCode: 'DEL' },
    arrival: { time: '22:05', airportCode: 'COK' },
    duration: 450,
    price: 19400,
    stops: 1,
    layover: ['MAA'],
    baggage: { cabin: '7 kg', checkIn: '15 kg' },
  },
  {
    id: 'vistara-uk995-del-cok-009',
    airline: { name: 'Vistara', logoCode: 'UK', color: '#4B1D5F' },
    flightNumber: 'UK 995',
    departure: { time: '17:20', airportCode: 'DEL' },
    arrival: { time: '23:55', airportCode: 'COK' },
    duration: 395,
    price: 31280,
    stops: 1,
    layover: ['BOM'],
    baggage: { cabin: '7 kg', checkIn: '25 kg' },
  },
  {
    id: 'airindia-ai465-del-cok-010',
    airline: { name: 'Air India', logoCode: 'AI', color: '#D71920' },
    flightNumber: 'AI 465',
    departure: { time: '19:10', airportCode: 'DEL' },
    arrival: { time: '02:20', airportCode: 'COK' },
    duration: 430,
    price: 22900,
    stops: 1,
    layover: ['BLR'],
    baggage: { cabin: '7 kg', checkIn: '25 kg' },
  },
]

export const fareOptions = [
  { name: 'Economy', price: 'EUR 101.53', label: 'SAVER', tone: 'white', desc: 'Affordable fares & value for money' },
  { name: 'Premium Economy', price: 'EUR 105.17', label: 'FARE BY MAKEMYTRIP', tone: 'blue', desc: 'Front row comfortable seats + meals' },
  { name: 'Business', price: 'EUR 110.22', label: 'FLEXI PLUS', tone: 'gold', desc: 'Luxury experience with premium services' },
  { name: 'First Class', price: 'EUR 149.90', label: 'ELITE', tone: 'blue', desc: 'Priority comfort with full flexibility' },
]

export const destinations = [
  ['Paris, France', 'The city of lights, art, food and unforgettable experiences.', 'From €35'],
  ['Santorini, Greece', 'Cliffside stays, blue domes and sunset coastlines.', 'From €62'],
  ['Dubai, UAE', 'Skyline views, shopping escapes and warm winter breaks.', 'From €89'],
  ['Bali, Indonesia', 'Beaches, temples and relaxed tropical routes.', 'From €76'],
]

export const benefits = [
  ['Best prices, always', 'We compare hundreds of airlines and travel sites.', Tag],
  ['No hidden fees', 'What you see is what you pay.', ShieldCheck],
  ['24/7 real support', 'Our travel experts are here any time.', Headphones],
  ['Smart search', 'Powerful filters and AI recommendations.', SlidersHorizontal],
  ['Secure booking', 'Encrypted payment and passenger details.', ShieldCheck],
  ['Flexible options', 'Easily change or cancel selected trips.', CalendarDays],
]

export const bookingSteps = ['Trip Summary', 'Traveller Details', 'Seats & Meals', 'Add-ons', 'Payment']

export const addOns = [
  ['Airport Services', 'Fast track assistance at terminal gates', Car],
  ['Priority Boarding', 'Board early and settle in sooner', Ticket],
  ['Baggage Upgrade', 'Add extra checked baggage allowance', Luggage],
  ['Lounge Access', 'Relax before departure with refreshments', Coffee],
  ['Travel Assistance', 'Support through airport formalities', Headphones],
]

export const dashboardItems = [
  ['Upcoming Trips', 'New Delhi to Bengaluru', Plane],
  ['Booking History', '6 completed trips', Ticket],
  ['Saved Travellers', 'Pratham Raj', UserRound],
  ['Wallet', 'EUR 20 balance', WalletCards],
  ['Rewards', '1,240 points', Sparkles],
  ['Coupons', '3 active offers', BadgePercent],
  ['Profile Settings', 'Contact and GST details', Globe2],
]

export const paymentMethods = [
  ['Credit / Debit Card', CreditCard],
  ['UPI', WalletCards],
  ['Net Banking', Globe2],
  ['Wallets', WalletCards],
  ['EMI', CircleDollarSign],
]

export const tripSummary = {
  route: 'New Delhi (DEL) → Bengaluru (BLR)',
  airline: 'IndiGo',
  flight: '6E 322',
  date: 'Sun, 21 Jun',
  time: '10:30 AM - 12:40 PM',
  duration: '2h 10m',
  traveller: 'Pratham Raj',
  seat: '17F',
  meal: 'Veg Meal',
  baggage: '15 Kg',
  total: 'EUR 156.14',
}

export const navItems = [
  ['Flights', Plane],
  ['Hotels', Hotel],
  ['Car hire', Car],
  ['Deals', BadgePercent],
  ['Explore', MapPin],
]
