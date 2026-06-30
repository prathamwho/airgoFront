import { Star } from 'lucide-react'
import { benefits } from '../../data'

export default function WhyAirGlobe() {
  return (
    <section className="container-air mt-8">
      <div className="grid gap-6 rounded-[var(--radius-panel)] bg-white p-8 shadow-[var(--shadow-card)] lg:grid-cols-[1fr_0.9fr]">
        <div>
          <span className="rounded-[var(--radius-pill)] bg-[var(--blue-400)] px-4 py-2 text-sm font-semibold text-[var(--primary-blue)]">Why AirGo?</span>
          <h2 className="mt-6 text-4xl font-semibold leading-tight">More than a booking site. Your travel partner.</h2>
          <p className="mt-4 max-w-[560px] font-medium text-[var(--muted)]">
            We combine transparent pricing, flexible options, secure payments and real support into one calm travel booking flow.
          </p>
        </div>
        <div className="rounded-[var(--radius-xl)] bg-[var(--blue-400)] p-6">
          <h3 className="text-3xl font-semibold">Built on trust. Loved by millions.</h3>
          <div className="mt-5 flex items-center gap-3">
            <div className="flex -space-x-2">
              {[1, 2, 3].map((n) => <span key={n} className="grid size-10 place-items-center rounded-full border-2 border-white bg-[var(--accent-yellow)] font-semibold">{n}</span>)}
            </div>
            <div>
              <div className="flex text-[var(--accent-yellow)]">{[1, 2, 3, 4, 5].map((n) => <Star key={n} size={18} fill="currentColor" />)}</div>
              <p className="font-semibold">4.8/5 from 1M+ travelers</p>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-3 lg:grid-cols-6">
        {benefits.map(([title, text, Icon]) => (
          <div key={title} className="panel p-5">
            <span className="icon-tile"><Icon size={20} /></span>
            <h3 className="mt-4 font-semibold">{title}</h3>
            <p className="mt-2 text-sm font-medium text-[var(--muted)]">{text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
