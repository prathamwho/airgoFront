import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, Bell, ChevronDown, Heart, Plane } from 'lucide-react'
import FareOptionsModal from '../components/search/FareOptionsModal'
import SearchWidget from '../components/search/SearchWidget'
import { flights as mockFlights } from '../data'
import { bookingApi, flightApi } from '../services/api'

const initialFilters = {
  airlines: [],
  priceRange: [0, 40000],
  stops: [],
  departureTimes: [],
}

const dateFares = [
  { id: 'jul-22', label: 'Tue, 22 Jul', price: 28450 },
  { id: 'jul-23', label: 'Wed, 23 Jul', price: 29290 },
  { id: 'jul-24', label: 'Thu, 24 Jul', price: 28140 },
  { id: 'jul-25', label: 'Fri, 25 Jul', price: 30120 },
  { id: 'jul-26', label: 'Sat, 26 Jul', price: 31890 },
]

const stopOptions = [
  { label: 'Direct', value: 0 },
  { label: '1 stop', value: 1 },
  { label: '2+ stops', value: 2 },
]

const departureTimeOptions = [
  { label: 'Morning', value: 'morning', range: [5, 12] },
  { label: 'Afternoon', value: 'afternoon', range: [12, 17] },
  { label: 'Evening', value: 'evening', range: [17, 21] },
  { label: 'Night', value: 'night', range: [21, 29] },
]

const formatPrice = (price) => `₹${price.toLocaleString('en-IN')}`

const formatDuration = (minutes) => {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return `${hours}h ${mins ? `${mins}m` : ''}`.trim()
}

const getDepartureHour = (time) => {
  const [hour] = time.split(':').map(Number)
  return hour
}

const isInDepartureWindow = (flight, windowValue) => {
  const option = departureTimeOptions.find((item) => item.value === windowValue)
  if (!option) return true
  const hour = getDepartureHour(flight.departure.time)
  const normalizedHour = hour < 5 ? hour + 24 : hour
  return normalizedHour >= option.range[0] && normalizedHour < option.range[1]
}

function FilterSection({ title, summary, children }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-t border-[var(--line)] py-4">
      <button type="button" className="flex w-full items-center justify-between text-left" onClick={() => setOpen((value) => !value)}>
        <span>
          <b className="font-semibold">{title}</b>
          <small className="block font-medium text-[var(--muted)]">{summary}</small>
        </span>
        <ChevronDown size={18} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open ? <div className="mt-4 grid gap-3">{children}</div> : null}
    </div>
  )
}

function CheckboxOption({ checked, label, onChange }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm font-medium">
      <input type="checkbox" checked={checked} onChange={onChange} className="size-4 accent-[var(--primary-blue)]" />
      {label}
    </label>
  )
}

function FilterSidebar({ filters, updateFilter, clearAllFilters, airlines }) {
  const toggleArrayValue = (key, value) => {
    updateFilter(key, filters[key].includes(value)
      ? filters[key].filter((item) => item !== value)
      : [...filters[key], value])
  }

  return (
    <aside className="panel p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Filters</h2>
        <button type="button" className="font-semibold text-[var(--primary-blue)]" onClick={clearAllFilters}>Clear all</button>
      </div>
      <div className="mt-5">
        <FilterSection title="Price" summary={`${formatPrice(filters.priceRange[0])} - ${formatPrice(filters.priceRange[1])}`}>
          <input
            type="range"
            min="0"
            max="40000"
            step="1000"
            value={filters.priceRange[1]}
            onChange={(event) => updateFilter('priceRange', [0, Number(event.target.value)])}
            className="w-full accent-[var(--primary-blue)]"
          />
        </FilterSection>
        <FilterSection title="Departure time" summary={filters.departureTimes.length ? `${filters.departureTimes.length} selected` : 'Any time'}>
          {departureTimeOptions.map((option) => (
            <CheckboxOption
              key={option.value}
              label={option.label}
              checked={filters.departureTimes.includes(option.value)}
              onChange={() => toggleArrayValue('departureTimes', option.value)}
            />
          ))}
        </FilterSection>
        <FilterSection title="Stops" summary={filters.stops.length ? `${filters.stops.length} selected` : 'All stops'}>
          {stopOptions.map((option) => (
            <CheckboxOption
              key={option.value}
              label={option.label}
              checked={filters.stops.includes(option.value)}
              onChange={() => toggleArrayValue('stops', option.value)}
            />
          ))}
        </FilterSection>
        <FilterSection title="Airlines" summary={filters.airlines.length ? `${filters.airlines.length} selected` : 'All airlines'}>
          {airlines.map((airline) => (
            <CheckboxOption
              key={airline}
              label={airline}
              checked={filters.airlines.includes(airline)}
              onChange={() => toggleArrayValue('airlines', airline)}
            />
          ))}
        </FilterSection>
      </div>
    </aside>
  )
}

function mapApiFlight(flight) {
  return {
    ...flight,
    duration: flight.durationMinutes ?? flight.duration,
    price: flight.price?.amount ?? flight.price,
  }
}

function FlightCard({ flight, onViewPrices }) {
  const [isFavorite, setIsFavorite] = useState(false)
  const stopLabel = flight.stops === 0 ? 'Direct' : `${flight.stops} stop${flight.stops > 1 ? 's' : ''} (${flight.layover.join(', ')})`

  return (
    <article className="panel grid items-center gap-5 p-5 md:grid-cols-[170px_1fr_220px]">
      <div className="flex items-center gap-4">
        <span className="grid size-12 place-items-center rounded-[var(--radius-md)] text-sm font-semibold text-white" style={{ background: flight.airline.color }}>
          {flight.airline.logoCode}
        </span>
        <div>
          <h3 className="font-semibold">{flight.airline.name}</h3>
          <p className="text-sm font-medium text-[var(--muted)]">{flight.flightNumber}</p>
        </div>
      </div>
      <div className="grid grid-cols-[1fr_1.2fr_1fr] items-center text-center">
        <div>
          <p className="text-2xl font-semibold">{flight.departure.time}</p>
          <p className="font-medium text-[var(--muted)]">{flight.departure.airportCode}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-[var(--muted)]">{formatDuration(flight.duration)}</p>
          <div className="my-2 flex items-center">
            <span className="h-px flex-1 bg-[var(--line)]" />
            <Plane size={15} />
            <span className="h-px flex-1 bg-[var(--line)]" />
          </div>
          <p className={`text-sm font-semibold ${flight.stops === 0 ? 'text-[var(--success)]' : 'text-[var(--primary-blue)]'}`}>{stopLabel}</p>
        </div>
        <div>
          <p className="text-2xl font-semibold">{flight.arrival.time}</p>
          <p className="font-medium text-[var(--muted)]">{flight.arrival.airportCode}</p>
        </div>
      </div>
      <div className="border-l border-[var(--line)] pl-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-[var(--muted)]">from</p>
            <p className="text-2xl font-semibold">{formatPrice(flight.price)}</p>
          </div>
          <button type="button" aria-label="Save flight" onClick={() => setIsFavorite((value) => !value)}>
            <Heart className={isFavorite ? 'fill-[var(--primary-blue)] text-[var(--primary-blue)]' : ''} />
          </button>
        </div>
        <button type="button" className="btn-yellow mt-5 w-full" onClick={() => onViewPrices(flight)}>
          View prices <ArrowRight size={18} />
        </button>
      </div>
      <div className="flex gap-3 text-sm font-semibold text-[var(--muted)] md:col-span-3">
        <span className="rounded-[var(--radius-sm)] bg-[var(--blue-400)] px-3 py-2">{flight.baggage.cabin}</span>
        <span className="rounded-[var(--radius-sm)] bg-[var(--blue-400)] px-3 py-2">{flight.baggage.checkIn}</span>
      </div>
    </article>
  )
}

function FlightSkeleton() {
  return (
    <div className="panel grid animate-pulse gap-5 p-5 md:grid-cols-[170px_1fr_220px]">
      <div className="h-12 rounded-[var(--radius-md)] bg-[var(--blue-400)]" />
      <div className="h-20 rounded-[var(--radius-md)] bg-[var(--blue-400)]" />
      <div className="h-24 rounded-[var(--radius-md)] bg-[var(--blue-400)]" />
    </div>
  )
}

export default function FlightResultsPage({ setScreen, onBook, searchCriteria, setSearchCriteria }) {
  const [flights, setFlights] = useState(mockFlights)
  const [filteredFlights, setFilteredFlights] = useState(mockFlights)
  const [isLoading, setIsLoading] = useState(false)
  const [selectedFlight, setSelectedFlight] = useState(null)
  const [activeTab, setActiveTab] = useState('All')
  const [filters, setFilters] = useState(initialFilters)
  const [activeDateId, setActiveDateId] = useState('jul-24')
  const [priceAlerts, setPriceAlerts] = useState(false)
  const [isBooking, setIsBooking] = useState(false)

  const airlines = useMemo(() => [...new Set(flights.map((flight) => flight.airline.name))], [flights])
  const resultSummary = `${filteredFlights.length} result${filteredFlights.length === 1 ? '' : 's'} sorted by ${activeTab}`

  const updateFilter = (key, value) => {
    setFilters((current) => ({ ...current, [key]: value }))
  }

  const clearAllFilters = () => {
    setFilters(initialFilters)
    setActiveTab('All')
  }

  const bookSelectedFlight = async (fare) => {
    if (!selectedFlight) return

    const fallbackBooking = {
      bookingId: 'booking_1',
      selectedFlight,
      fare,
      source: 'fallback',
    }

    setIsBooking(true)
    try {
      const response = await bookingApi.create({
        flightId: selectedFlight.id,
        fareId: fare?.id || 'fare_saver',
        userId: 1,
        noOfSeats: 1,
      })
      onBook?.({
        ...response,
        selectedFlight,
        fare,
        bookingId: response.bookingId || `booking_${response.rawBooking?.id || 1}`,
        source: 'backend',
      })
    } catch {
      onBook?.(fallbackBooking)
    } finally {
      setIsBooking(false)
      setSelectedFlight(null)
    }
  }

  useEffect(() => {
    if (!searchCriteria) return undefined

    let isActive = true
    setIsLoading(true)

    flightApi.search(searchCriteria)
      .then((response) => {
        if (!isActive) return
        const nextFlights = response.flights?.map(mapApiFlight) || []
        if (nextFlights.length) {
          setFlights(nextFlights)
        }
      })
      .catch(() => {
        if (isActive) setFlights(mockFlights)
      })
      .finally(() => {
        if (isActive) setIsLoading(false)
      })

    return () => {
      isActive = false
    }
  }, [searchCriteria])

  useEffect(() => {
    setIsLoading(true)

    const timer = window.setTimeout(() => {
      let nextFlights = [...flights]

      if (filters.airlines.length) {
        nextFlights = nextFlights.filter((flight) => filters.airlines.includes(flight.airline.name))
      }

      nextFlights = nextFlights.filter((flight) => flight.price >= filters.priceRange[0] && flight.price <= filters.priceRange[1])

      if (filters.stops.length) {
        nextFlights = nextFlights.filter((flight) => filters.stops.some((stop) => (stop === 2 ? flight.stops >= 2 : flight.stops === stop)))
      }

      if (filters.departureTimes.length) {
        nextFlights = nextFlights.filter((flight) => filters.departureTimes.some((windowValue) => isInDepartureWindow(flight, windowValue)))
      }

      if (activeTab === 'Cheapest') {
        nextFlights.sort((a, b) => a.price - b.price)
      } else if (activeTab === 'Fastest') {
        nextFlights.sort((a, b) => a.duration - b.duration)
      }

      setFilteredFlights(nextFlights)
      setIsLoading(false)
    }, 180)

    return () => window.clearTimeout(timer)
  }, [activeTab, filters, flights])

  return (
    <main className="pb-12">
      <div className="h-36 bg-[var(--primary-blue)]" />
      <section className="container-air -mt-20">
        <SearchWidget
          onSearch={(payload) => {
            setSearchCriteria?.(payload)
            setScreen('results')
          }}
        />
        <div className="mt-6 grid gap-5 lg:grid-cols-[280px_1fr]">
          <FilterSidebar filters={filters} updateFilter={updateFilter} clearAllFilters={clearAllFilters} airlines={airlines} />
          <section className="grid gap-4">
            <div className="panel flex items-center overflow-hidden">
              {dateFares.map((date) => (
                <button
                  type="button"
                  key={date.id}
                  onClick={() => setActiveDateId(date.id)}
                  className={`min-h-[72px] flex-1 border-r border-[var(--line)] px-3 text-sm font-semibold ${activeDateId === date.id ? 'bg-[var(--primary-blue)] text-white' : ''}`}
                >
                  <span className="block">{date.label}</span>
                  <span className="block">{formatPrice(date.price)}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between gap-4">
              <p className="text-lg font-medium">{resultSummary}</p>
              <button type="button" className={`flex items-center gap-2 rounded-[var(--radius-md)] px-4 py-3 font-semibold ${priceAlerts ? 'bg-[var(--primary-blue)] text-white' : 'bg-[var(--blue-400)] text-[var(--text-dark)]'}`} onClick={() => setPriceAlerts((value) => !value)}>
                <Bell size={16} /> {priceAlerts ? 'Price Alerts On' : 'Get Price Alerts'}
              </button>
            </div>

            <div className="panel grid overflow-hidden md:grid-cols-3">
              {['All', 'Cheapest', 'Fastest'].map((tab) => (
                <button
                  type="button"
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`min-h-[64px] border-r border-[var(--line)] text-base font-semibold ${activeTab === tab ? 'bg-[var(--primary-blue)] text-white' : ''}`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {isLoading ? (
              <>
                <FlightSkeleton />
                <FlightSkeleton />
                <FlightSkeleton />
              </>
            ) : filteredFlights.length ? (
              filteredFlights.map((flight) => <FlightCard key={flight.id} flight={flight} onViewPrices={setSelectedFlight} />)
            ) : (
              <div className="panel grid min-h-[260px] place-items-center p-8 text-center">
                <div>
                  <h2 className="text-2xl font-semibold">No flights found matching your filters</h2>
                  <p className="mt-2 font-medium text-[var(--muted)]">Try removing a filter or widening your price range.</p>
                  <button type="button" className="btn-primary mt-6" onClick={clearAllFilters}>Clear Filters</button>
                </div>
              </div>
            )}
          </section>
        </div>
      </section>
      <FareOptionsModal
        isOpen={Boolean(selectedFlight)}
        selectedFlight={selectedFlight}
        isBooking={isBooking}
        onClose={() => setSelectedFlight(null)}
        onBook={bookSelectedFlight}
      />
    </main>
  )
}
