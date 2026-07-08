import { useRef } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'

export default function Promotions() {
  const railRef = useRef(null)
  const promos = [
    ['Discover Europe with Etihad', 'Amazing experiences await', 'Book now'],
    ['Airline Deals', 'Limited seats on popular routes', 'Explore deals'],
    ['Seasonal Offers', 'Smart fares for summer escapes', 'View offers'],
  ]

  const scrollPromos = (direction) => {
    const rail = railRef.current
    if (!rail) return
    rail.scrollBy({ left: direction * rail.clientWidth, behavior: 'smooth' })
  }

  return (
    <section className="container-air mt-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Promotional banners</h2>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous promotion" className="btn-ghost size-10 p-0" onClick={() => scrollPromos(-1)}><ChevronLeft size={18} /></button>
          <button type="button" aria-label="Next promotion" className="btn-ghost size-10 p-0" onClick={() => scrollPromos(1)}><ChevronRight size={18} /></button>
        </div>
      </div>
      <div ref={railRef} className="mt-4 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-3">
        {promos.map(([title, text, action], index) => (
          <article key={title} className="promo-hero min-w-full snap-start rounded-[var(--radius-panel)] p-9 text-white shadow-[var(--shadow-card)]">
            <span className="rounded-[var(--radius-pill)] bg-[rgba(254,191,9,0.18)] px-4 py-2 text-sm font-semibold text-[var(--accent-yellow)]">
              {index === 0 ? 'Trending now' : 'Limited time'}
            </span>
            <h3 className="mt-10 max-w-[520px] text-5xl font-semibold leading-none">
              {title.includes('Etihad') ? <>Discover Europe with <span className="text-[var(--accent-yellow)]">Etihad</span></> : title}
            </h3>
            <p className="mt-4 text-xl font-medium">{text}</p>
            <button type="button" disabled title="Offer booking will be enabled after backend integration" className="btn-outline mt-7 cursor-not-allowed opacity-70">{action} <ArrowRight size={18} /></button>
          </article>
        ))}
      </div>
    </section>
  )
}
