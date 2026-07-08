import { ArrowLeft, ArrowRight, CheckCircle2, Heart } from 'lucide-react'
import { useState } from 'react'
import { destinations } from '../../data'

export default function PopularDestinations({ setScreen }) {
  const [activeTab, setActiveTab] = useState('Overview')
  const tabs = ['Overview', 'Things to do', 'Flights', 'Hotels']

  return (
    <section className="container-air mt-6 rounded-[var(--radius-panel)] bg-white p-4 shadow-[var(--shadow-card)]">
      <div className="destination-hero min-h-[330px] rounded-[var(--radius-xl)] p-8 text-white">
        <button type="button" disabled title="Already on the landing page" className="mb-16 flex cursor-not-allowed items-center gap-2 rounded-[var(--radius-pill)] bg-white/15 px-4 py-2 font-medium opacity-70">
          <ArrowLeft size={16} /> Back
        </button>
        <span className="rounded-[var(--radius-pill)] bg-[rgba(254,191,9,0.2)] px-4 py-2 text-sm font-semibold text-[var(--accent-yellow)]">
          Popular destination
        </span>
        <h2 className="mt-4 text-5xl font-semibold">Paris, France <CheckCircle2 className="inline text-[var(--primary-blue)]" size={24} /></h2>
        <p className="mt-3 max-w-[360px] text-lg font-medium">The city of lights, art, food and unforgettable experiences.</p>
      </div>
      <div className="mx-auto -mt-10 grid max-w-[930px] gap-4 rounded-[var(--radius-lg)] bg-white p-5 shadow-[var(--shadow-card)] md:grid-cols-4">
        {tabs.map((tab) => (
          <button type="button" key={tab} onClick={() => setActiveTab(tab)} className={`border-b-2 pb-3 font-semibold ${activeTab === tab ? 'border-[var(--primary-blue)] text-[var(--primary-blue)]' : 'border-transparent'}`}>
            {tab}
          </button>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between">
        <h3 className="text-xl font-semibold">Top experiences in Paris</h3>
        <button type="button" className="font-semibold text-[var(--primary-blue)]" onClick={() => setScreen('destination')}>View all <ArrowRight className="inline" size={16} /></button>
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-4">
        {destinations.map(([title, text, price]) => (
          <button type="button" onClick={() => setScreen('destination')} key={title} className="card overflow-hidden text-left transition hover:-translate-y-1 hover:border-[var(--primary-blue)]">
            <div className="h-28 bg-gradient-to-br from-[var(--blue-700)] via-[var(--blue-500)] to-[var(--accent-yellow)]" />
            <div className="p-4">
              <div className="flex justify-between"><h4 className="font-semibold">{title.split(',')[0]}</h4><Heart size={18} /></div>
              <p className="mt-1 text-sm font-medium text-[var(--muted)]">{text}</p>
              <p className="mt-2 text-sm font-semibold">{price}</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}
