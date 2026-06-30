import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export default function FAQ() {
  const [open, setOpen] = useState(null)
  const questions = [
    ['How does AirGlobe work?', 'AirGlobe compares flight options and lets travellers continue into a simple booking flow.'],
    ['How can I find the cheapest flight using AirGlobe?', 'Use flexible dates, cheapest tabs, filters, and price alerts from the search results.'],
    ['Where should I book a flight to right now?', 'Popular routes and destinations are highlighted in the destination cards.'],
    ['Do I book my flight with AirGlobe?', 'Yes, the booking flow continues from selected fares into passenger details and payment.'],
    ['Does AirGlobe do hotels too?', 'Hotel cards are shown as partner discovery content on the landing page.'],
    ['What about car hire?', 'Car hire is not part of this landing screen after the navbar cleanup.'],
    ['What is a Price Alert?', 'It is a saved alert for changes in selected route pricing.'],
    ['Can I book a flexible flight ticket?', 'Flexible fare options appear inside the fare details popup.'],
  ]

  return (
    <section className="container-air mt-8 rounded-[var(--radius-panel)] bg-white p-8 shadow-[var(--shadow-card)]">
      <span className="rounded-[var(--radius-pill)] bg-[var(--blue-400)] px-4 py-2 text-sm font-semibold text-[var(--primary-blue)]">FAQs</span>
      <h2 className="mt-5 text-3xl font-semibold">Booking flights with AirGlobe</h2>
      <div className="mt-5 grid gap-x-8 md:grid-cols-2">
        {questions.map(([question, answer], index) => (
          <div key={question} className="border-b border-[var(--line)]">
            <button
              type="button"
              className="flex w-full cursor-pointer items-center justify-between py-4 text-left font-medium"
              onClick={() => setOpen(open === index ? null : index)}
            >
              {question}
              <ChevronDown size={18} className={`transition-transform ${open === index ? 'rotate-180' : ''}`} />
            </button>
            {open === index ? <p className="pb-4 pr-8 text-sm font-medium text-[var(--muted)]">{answer}</p> : null}
          </div>
        ))}
      </div>
    </section>
  )
}
