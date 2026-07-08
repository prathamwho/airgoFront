import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Bell, CalendarDays, ChevronDown, Search, UserRound, X } from 'lucide-react'
import DateSelector from '../ui/DateSelector'
import LocationPicker from '../ui/LocationPicker'
import PassengerSelector from '../ui/PassengerSelector'

const defaultTrips = [
  {
    from: { city: 'Delhi', code: 'DEL', airport: 'Indira Gandhi International' },
    to: { city: 'Paris', code: 'PAR', airport: 'Charles de Gaulle' },
    depart: '24 Jul, 2025',
  },
  {
    from: { city: 'Bengaluru', code: 'BLR', airport: 'Bengaluru International Airport India' },
    to: { city: 'Select City', code: '', airport: '' },
    depart: '27 Jun, 2026',
  },
]

function setAnchorFromElement(element, setPopoverAnchor) {
  const rect = element.getBoundingClientRect()
  setPopoverAnchor({
    left: rect.left + rect.width / 2,
    top: rect.bottom + 10,
  })
}

function PickerPopover({ anchor, children, onClose, wide = false }) {
  if (!anchor) return null

  return createPortal(
    <div className="fixed z-[9999] -translate-x-1/2" style={{ left: anchor.left, top: anchor.top }}>
      <button
        type="button"
        aria-label="Close picker"
        className="absolute -right-3 -top-3 z-10 grid size-8 place-items-center rounded-full bg-white text-[var(--text-dark)] shadow-[var(--shadow-card)]"
        onClick={onClose}
      >
        <X size={16} />
      </button>
      <div className={wide ? 'max-w-[calc(100vw-32px)] overflow-x-auto' : ''}>{children}</div>
    </div>,
    document.body,
  )
}

function TripModeTabs({ tripMode, setTripMode }) {
  const options = [
    ['round-trip', 'Round Trip'],
    ['one-way', 'One Way'],
    ['multi-city', 'Multi City'],
  ]

  return (
    <div className="flex flex-wrap gap-3">
      {options.map(([value, label]) => (
        <button
          type="button"
          key={value}
          onClick={() => setTripMode(value)}
          className={`flex items-center gap-2 rounded-[var(--radius-pill)] px-3 py-2 text-sm font-semibold ${
            tripMode === value ? 'bg-[var(--blue-400)] text-[var(--primary-blue)]' : 'text-[var(--muted)]'
          }`}
        >
          <span className={`grid size-4 place-items-center rounded-full border text-[10px] ${tripMode === value ? 'border-[var(--primary-blue)] bg-[var(--primary-blue)] text-white' : 'border-[var(--muted)]'}`}>
            {tripMode === value ? '✓' : ''}
          </span>
          {label}
        </button>
      ))}
    </div>
  )
}

function Field({ label, title, detail, icon: Icon, muted = false, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-[76px] flex-1 border-r border-[var(--line)] px-5 text-left transition-colors last:border-r-0 ${
        muted ? 'bg-gray-50 text-gray-400' : 'bg-white text-[var(--text-dark)] hover:bg-[var(--blue-400)]/50'
      }`}
    >
      <p className={`text-sm font-medium ${muted ? 'text-gray-400' : 'text-[var(--muted)]'}`}>{label}</p>
      <div className="mt-1 flex items-center justify-between gap-3">
        <div>
          <p className={`text-xl font-semibold ${muted ? 'text-gray-400' : 'text-[var(--text-dark)]'}`}>{title}</p>
          <p className={`text-sm font-medium ${muted ? 'text-gray-400' : 'text-[var(--muted)]'}`}>{detail}</p>
        </div>
        {Icon ? <Icon className={muted ? 'text-gray-400' : 'text-[var(--text-dark)]'} size={22} /> : null}
      </div>
    </button>
  )
}

function MultiCityRow({ trip, index, openPicker }) {
  return (
    <div className="grid overflow-hidden rounded-[var(--radius-lg)] border border-[var(--line)] bg-white lg:grid-cols-[1.2fr_1.2fr_0.65fr_1fr]">
      <Field
        label="From"
        title={trip.from.code ? `${trip.from.city} (${trip.from.code})` : trip.from.city}
        detail={trip.from.airport}
        onClick={(event) => openPicker(index, 'from', event.currentTarget)}
      />
      <Field
        label="To"
        title={trip.to.code ? `${trip.to.city} (${trip.to.code})` : trip.to.city}
        detail={trip.to.airport}
        onClick={(event) => openPicker(index, 'to', event.currentTarget)}
      />
      <Field
        label="Departure"
        title={trip.depart}
        detail={index === 0 ? 'Friday' : 'Saturday'}
        icon={CalendarDays}
        onClick={(event) => openPicker(index, 'depart', event.currentTarget)}
      />
      <div className="flex items-center px-5">
        {index === 0 ? (
          <button
            type="button"
            className="flex items-center gap-2 font-medium text-[var(--text-dark)]"
            onClick={(event) => openPicker(index, 'passengers', event.currentTarget)}
          >
            <UserRound size={17} /> 1 Traveller, Economy <ChevronDown size={16} />
          </button>
        ) : (
          <button type="button" className="btn-outline h-10 min-h-10 px-5">+ Add another city</button>
        )}
      </div>
    </div>
  )
}

export default function SearchWidget({ onSearch }) {
  const [tripMode, setTripMode] = useState('round-trip')
  const [activePicker, setActivePicker] = useState(null)
  const [popoverAnchor, setPopoverAnchor] = useState(null)
  const [trips, setTrips] = useState(defaultTrips)
  const [priceAlerts, setPriceAlerts] = useState(false)

  const closePicker = () => {
    setActivePicker(null)
    setPopoverAnchor(null)
  }

  const openPicker = (tripIndex, field, element) => {
    setAnchorFromElement(element, setPopoverAnchor)
    if (field === 'return' && tripMode === 'one-way') setTripMode('round-trip')
    setActivePicker({ tripIndex, field })
  }

  const selectLocation = (location) => {
    setTrips((current) => current.map((trip, index) => (
      index === activePicker?.tripIndex
        ? { ...trip, [activePicker.field]: { city: location.city.replace(/,.*/, ''), code: location.code, airport: location.airport } }
        : trip
    )))
    closePicker()
  }

  useEffect(() => {
    if (!activePicker) return undefined
    const handleScroll = () => closePicker()
    window.addEventListener('scroll', handleScroll, true)
    window.addEventListener('resize', closePicker)
    return () => {
      window.removeEventListener('scroll', handleScroll, true)
      window.removeEventListener('resize', closePicker)
    }
  }, [activePicker])

  const activeField = activePicker?.field
  const createSearchPayload = () => ({
    tripType: tripMode,
    from: trips[0].from.code,
    to: trips[0].to.code,
    departureDate: '2026-06-21',
    returnDate: tripMode === 'one-way' ? null : '2026-06-23',
    passengers: { adults: 1, children: 0, infants: 0 },
    cabinClass: 'economy',
    nearbyAirports: true,
  })
  const submitSearch = () => onSearch?.(createSearchPayload())

  return (
    <div className="panel relative z-50 overflow-visible">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] px-5 py-3">
        <TripModeTabs tripMode={tripMode} setTripMode={setTripMode} />
        {tripMode !== 'multi-city' && (
          <button type="button" className="flex items-center gap-2 text-sm font-medium text-[var(--text-dark)]" onClick={(event) => openPicker(0, 'passengers', event.currentTarget)}>
            <UserRound size={16} /> 1 Adult, Economy <ChevronDown size={16} />
          </button>
        )}
      </div>

      {tripMode === 'multi-city' ? (
        <div className="grid gap-4 p-5">
          <p className="justify-self-end text-sm font-medium text-[var(--text-dark)]">Book International and Domestic Flights</p>
          {trips.map((trip, index) => <MultiCityRow key={index} trip={trip} index={index} openPicker={openPicker} />)}
          <button type="button" className="btn-yellow justify-self-end" onClick={submitSearch}>
            <Search size={20} strokeWidth={2.5} />
            <span>Search</span>
          </button>
        </div>
      ) : (
        <>
          <div className="flex flex-col lg:flex-row">
            <Field label="From" title={`${trips[0].from.city} (${trips[0].from.code})`} detail={trips[0].from.airport} onClick={(event) => openPicker(0, 'from', event.currentTarget)} />
            <button type="button" className="grid min-h-[76px] w-full place-items-center border-r border-[var(--line)] lg:w-16" onClick={(event) => openPicker(0, 'from', event.currentTarget)}>
              <span className="grid size-11 place-items-center rounded-full border border-[var(--line)] bg-white text-xl font-semibold">{'\u2194'}</span>
            </button>
            <Field label="To" title={`${trips[0].to.city} (${trips[0].to.code})`} detail={trips[0].to.airport} onClick={(event) => openPicker(0, 'to', event.currentTarget)} />
            <Field label="Depart" title={trips[0].depart} detail="" icon={CalendarDays} onClick={(event) => openPicker(0, 'depart', event.currentTarget)} />
            <Field
              label="Return"
              title={tripMode === 'one-way' ? 'Add return' : '31 Jul, 2025'}
              detail=""
              icon={CalendarDays}
              muted={tripMode === 'one-way'}
              onClick={(event) => openPicker(0, 'return', event.currentTarget)}
            />
            <div className="p-3">
              <button type="button" className="btn-yellow h-full min-h-[76px] min-w-[140px] text-lg" onClick={submitSearch}>
                <Search size={22} strokeWidth={2.5} />
                <span>Search</span>
              </button>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] px-5 py-3 text-sm font-medium">
            <label className="flex cursor-pointer items-center gap-2">
              <input type="checkbox" defaultChecked className="size-4 accent-[var(--primary-blue)]" />
              Add nearby airports
            </label>
            <button type="button" className={`flex items-center gap-2 ${priceAlerts ? 'text-[var(--primary-blue)]' : 'text-[var(--muted)]'}`} onClick={() => setPriceAlerts((value) => !value)}>
              <Bell size={16} /> {priceAlerts ? 'Price alerts on' : 'Add price alerts'}
            </button>
          </div>
        </>
      )}

      {(activeField === 'from' || activeField === 'to') && (
        <PickerPopover anchor={popoverAnchor} onClose={closePicker}>
          <LocationPicker mode={activeField} onSelect={selectLocation} />
        </PickerPopover>
      )}
      {(activeField === 'depart' || activeField === 'return') && (
        <PickerPopover anchor={popoverAnchor} onClose={closePicker} wide>
          <DateSelector tripMode={tripMode} onApply={closePicker} />
        </PickerPopover>
      )}
      {activeField === 'passengers' && (
        <PickerPopover anchor={popoverAnchor} onClose={closePicker}>
          <PassengerSelector onApply={closePicker} />
        </PickerPopover>
      )}
    </div>
  )
}
