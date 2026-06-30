import { useMemo, useState } from 'react'

const formatShort = (date) => date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })

export default function DateSelector({ tripMode = 'round-trip', onApply }) {
  const [activeTab, setActiveTab] = useState('specific')
  const today = useMemo(() => {
    const d = new Date()
    d.setHours(0, 0, 0, 0)
    return d
  }, [])
  const maxDate = useMemo(() => new Date(today.getFullYear(), today.getMonth() + 6, today.getDate()), [today])
  const [baseDate, setBaseDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1))
  const [startDate, setStartDate] = useState(null)
  const [endDate, setEndDate] = useState(null)
  const [flexibleMonth, setFlexibleMonth] = useState(null)
  const isRoundTrip = tripMode !== 'one-way'

  const isCurrentMonth = baseDate.getFullYear() === today.getFullYear() && baseDate.getMonth() === today.getMonth()
  const nextMonthDate = new Date(baseDate.getFullYear(), baseDate.getMonth() + 1, 1)
  const lastAllowedMonth = new Date(maxDate.getFullYear(), maxDate.getMonth(), 1)
  const canGoNext = nextMonthDate < lastAllowedMonth

  const nextMonth = () => {
    if (canGoNext) setBaseDate(new Date(baseDate.getFullYear(), baseDate.getMonth() + 1, 1))
  }

  const prevMonth = () => {
    if (!isCurrentMonth) setBaseDate(new Date(baseDate.getFullYear(), baseDate.getMonth() - 1, 1))
  }

  const handleDateClick = (date) => {
    if (date < today || date > maxDate) return

    if (!isRoundTrip) {
      setStartDate(date)
      setEndDate(null)
      return
    }

    if (!startDate || endDate || date < startDate) {
      setStartDate(date)
      setEndDate(null)
      return
    }

    setEndDate(date)
  }

  const generateMonthGrid = (year, month) => {
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    const firstDay = new Date(year, month, 1).getDay()
    const offset = (firstDay + 6) % 7
    const grid = []

    for (let i = 0; i < offset; i += 1) {
      grid.push(<div key={`empty-${i}`} className="h-8" />)
    }

    for (let d = 1; d <= daysInMonth; d += 1) {
      const currentDate = new Date(year, month, d)
      const time = currentDate.getTime()
      const isDisabled = currentDate < today || currentDate > maxDate
      const isStart = startDate && time === startDate.getTime()
      const isEnd = endDate && time === endDate.getTime()
      const inRange = isRoundTrip && startDate && endDate && currentDate > startDate && currentDate < endDate

      let wrapperClass = 'my-1 flex h-8 items-center justify-center'
      let innerClass = 'flex size-8 items-center justify-center rounded-full text-sm font-medium transition-colors'

      if (isDisabled) {
        innerClass += ' cursor-not-allowed text-gray-300'
      } else if (isStart && isRoundTrip && endDate) {
        wrapperClass += ' rounded-l-full bg-blue-100'
        innerClass += ' bg-blue-600 text-white shadow-sm'
      } else if (isEnd) {
        wrapperClass += ' rounded-r-full bg-blue-100'
        innerClass += ' bg-blue-600 text-white shadow-sm'
      } else if (inRange) {
        wrapperClass += ' bg-blue-100'
        innerClass += ' text-gray-900'
      } else if (isStart) {
        innerClass += ' bg-blue-600 text-white shadow-sm'
      } else {
        innerClass += ' cursor-pointer text-gray-900 hover:bg-gray-100'
      }

      grid.push(
        <button type="button" key={d} className={wrapperClass} onClick={() => handleDateClick(currentDate)}>
          <span className={innerClass}>{d}</span>
        </button>,
      )
    }
    return grid
  }

  const leftDate = new Date(baseDate.getFullYear(), baseDate.getMonth(), 1)
  const rightDate = new Date(baseDate.getFullYear(), baseDate.getMonth() + 1, 1)
  const flexibleMonths = Array.from({ length: 6 }).map((_, i) => {
    const d = new Date(today.getFullYear(), today.getMonth() + i, 1)
    return {
      id: `${d.getFullYear()}-${d.getMonth()}`,
      date: d,
      month: d.toLocaleString('default', { month: 'long' }),
      year: d.getFullYear(),
    }
  })

  const applySelection = () => {
    onApply?.({
      startDate,
      endDate: isRoundTrip ? endDate : null,
      flexibleMonth,
    })
  }

  const canApply = activeTab === 'flexible'
    ? Boolean(flexibleMonth)
    : Boolean(startDate && (!isRoundTrip || endDate))

  return (
    <div className="w-[800px] rounded-2xl border border-gray-100 bg-white p-6 font-sans shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
      <div className="relative mb-6 flex items-center justify-between">
        <div className="flex cursor-pointer items-center rounded-lg border border-gray-300 px-3 py-1.5 transition-colors hover:bg-gray-50">
          <span className="text-sm font-medium">{isRoundTrip ? 'Round trip' : 'One way'}</span>
          <span className="ml-2 text-gray-600">⌄</span>
        </div>

        <div className="absolute left-1/2 flex -translate-x-1/2 rounded-lg bg-gray-50 p-1">
          {['specific', 'flexible'].map((tab) => (
            <button
              type="button"
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                activeTab === tab ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-700 hover:bg-gray-200'
              }`}
            >
              {tab === 'specific' ? 'Specific dates' : 'Flexible dates'}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'specific' && (
        <div className="mb-6 flex gap-8">
          {[leftDate, rightDate].map((monthDate, index) => (
            <div key={monthDate.toISOString()} className="flex-1 select-none">
              <div className="relative mb-4 flex items-center justify-center">
                {index === 0 ? (
                  <button
                    type="button"
                    onClick={prevMonth}
                    disabled={isCurrentMonth}
                    className={`absolute left-0 rounded-full p-1 ${isCurrentMonth ? 'cursor-not-allowed text-gray-300' : 'text-gray-800 hover:bg-gray-100'}`}
                  >
                    ‹
                  </button>
                ) : null}
                <h3 className="text-lg font-semibold text-gray-900">
                  {monthDate.toLocaleString('default', { month: 'long' })} {monthDate.getFullYear()}
                </h3>
                {index === 1 ? (
                  <button
                    type="button"
                    onClick={nextMonth}
                    disabled={!canGoNext}
                    className={`absolute right-0 rounded-full p-1 ${canGoNext ? 'text-gray-800 hover:bg-gray-100' : 'cursor-not-allowed text-gray-300'}`}
                  >
                    ›
                  </button>
                ) : null}
              </div>
              <div className="mb-2 grid grid-cols-7 gap-y-1 text-center">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, dayIndex) => (
                  <div key={`${day}-${dayIndex}`} className="mb-2 text-xs font-medium text-gray-500">{day}</div>
                ))}
                {generateMonthGrid(monthDate.getFullYear(), monthDate.getMonth())}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'flexible' && (
        <div className="mb-6 select-none">
          <h3 className="mb-4 text-lg font-semibold text-gray-900">Month</h3>
          <div className="grid grid-cols-6 gap-3">
            {flexibleMonths.map((item) => (
              <button
                type="button"
                key={item.id}
                onClick={() => setFlexibleMonth(item)}
                className={`flex h-24 flex-col items-center justify-center rounded-xl border p-4 transition-colors ${
                  flexibleMonth?.id === item.id
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-transparent bg-gray-50 hover:border-blue-200 hover:bg-blue-50'
                }`}
              >
                <span className="mb-1 text-xs text-gray-500">{item.year}</span>
                <span className="text-sm font-semibold text-gray-900">{item.month}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-2 flex items-center justify-between border-t border-gray-100 pt-4">
        <span className="text-sm text-gray-600">
          {activeTab === 'flexible'
            ? (flexibleMonth ? `${flexibleMonth.month} ${flexibleMonth.year}` : 'Select a month')
            : (startDate ? `${formatShort(startDate)}${isRoundTrip && endDate ? ` - ${formatShort(endDate)}` : ''}` : 'Select departure')}
        </span>
        <button
          type="button"
          className="rounded-lg bg-blue-600 px-6 py-2 font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400"
          disabled={!canApply}
          onClick={applySelection}
        >
          Apply
        </button>
      </div>
    </div>
  )
}
