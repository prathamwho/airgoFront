import { ArrowLeft } from 'lucide-react'

export default function DestinationDetail({ setScreen }) {
  return (
    <main className="container-air py-8">
      <section className="rounded-[var(--radius-panel)] bg-white p-5 shadow-[var(--shadow-card)]">
        <div className="destination-hero min-h-[460px] rounded-[var(--radius-xl)] p-8 text-white">
          <button type="button" className="btn-outline" onClick={() => setScreen('landing')}><ArrowLeft size={18} /> Back</button>
          <div className="mt-24 max-w-[560px]">
            <span className="rounded-[var(--radius-pill)] bg-[rgba(254,191,9,0.2)] px-4 py-2 text-sm font-semibold text-[var(--accent-yellow)]">Popular destination</span>
            <h1 className="mt-5 text-6xl font-semibold">Paris, France</h1>
            <p className="mt-4 text-xl font-medium">Culture, food, shopping, historic streets and bright flight routes from AirGlobe partners.</p>
          </div>
        </div>
      </section>
    </main>
  )
}
