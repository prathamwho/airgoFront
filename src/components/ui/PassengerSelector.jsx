import { useState } from 'react'

const classOptions = ['Economy', 'Premium Economy', 'Business', 'First Class']

function CounterRow({ label, hint, value, min = 0, max, onChange }) {
  const decrease = () => onChange(Math.max(min, value - 1))
  const increase = () => onChange(Math.min(max, value + 1))

  return (
    <div className="mb-6 flex items-center justify-between">
      <div>
        <h3 className="text-sm font-semibold text-gray-900">{label}</h3>
        <p className="mt-0.5 text-xs text-gray-500">{hint}</p>
      </div>
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={decrease}
          className="flex size-8 items-center justify-center rounded-lg bg-gray-100 text-gray-600 transition-colors hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={value <= min}
        >
          -
        </button>
        <span className="w-5 text-center font-semibold text-gray-900">{value}</span>
        <button
          type="button"
          onClick={increase}
          className="flex size-8 items-center justify-center rounded-lg bg-gray-100 text-gray-600 transition-colors hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={value >= max}
        >
          +
        </button>
      </div>
    </div>
  )
}

export default function PassengerSelector({ onApply }) {
  const [adults, setAdults] = useState(1)
  const [children, setChildren] = useState(0)
  const [infants, setInfants] = useState(0)
  const [isClassDropdownOpen, setIsClassDropdownOpen] = useState(false)
  const [selectedClass, setSelectedClass] = useState('Economy')

  return (
    <div className="w-[360px] rounded-2xl border border-gray-100 bg-white p-6 font-sans shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
      <CounterRow label="Adults" hint="Aged 18+" value={adults} min={1} max={10} onChange={setAdults} />
      <CounterRow label="Children" hint="Aged 2 - 17" value={children} max={20} onChange={setChildren} />
      <CounterRow label="Infants" hint="Below 2 years" value={infants} max={10} onChange={setInfants} />

      <div className="relative mb-6">
        <button
          type="button"
          onClick={() => setIsClassDropdownOpen(!isClassDropdownOpen)}
          className={`flex w-full items-center justify-between border p-3 text-left transition-all ${
            isClassDropdownOpen ? 'rounded-t-lg border-blue-500 text-blue-600' : 'rounded-lg border-blue-400 text-gray-900'
          }`}
        >
          <span className="text-sm font-semibold">{selectedClass}</span>
          <span className={`transition-transform ${isClassDropdownOpen ? 'rotate-180' : ''}`}>⌄</span>
        </button>

        {isClassDropdownOpen && (
          <div className="absolute left-0 right-0 top-full z-10 overflow-hidden rounded-b-lg border border-t-0 border-blue-500 bg-white shadow-lg">
            {classOptions.map((option) => (
              <button
                type="button"
                key={option}
                onClick={() => {
                  setSelectedClass(option)
                  setIsClassDropdownOpen(false)
                }}
                className={`flex w-full items-center justify-between border-b border-gray-100 px-4 py-2.5 text-left text-sm last:border-0 ${
                  selectedClass === option ? 'bg-blue-50 font-semibold text-blue-600' : 'text-gray-800 hover:bg-gray-50'
                }`}
              >
                {option}
                {selectedClass === option ? <span>✓</span> : null}
              </button>
            ))}
          </div>
        )}
      </div>

      <button
        type="button"
        className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
        onClick={() => onApply?.({ adults, children, infants, cabinClass: selectedClass })}
      >
        Apply
      </button>
    </div>
  )
}
