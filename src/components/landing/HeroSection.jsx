import SearchWidget from '../search/SearchWidget'
import { benefits } from '../../data'

function TrustStrip() {
  return (
    <div className="panel mt-5 grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-4">
      {benefits.slice(0, 4).map(([title, text, Icon]) => (
        <div key={title} className="flex items-center gap-3">
          <span className="icon-tile"><Icon size={21} /></span>
          <div>
            <p className="text-sm font-semibold">{title}</p>
            <p className="text-xs font-medium text-[var(--muted)]">{text}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default function HeroSection({ setScreen, setSearchCriteria }) {
  const handleSearch = (payload) => {
    setSearchCriteria?.(payload)
    setScreen('results')
  }

  return (
    <section className="container-air hero-media relative overflow-hidden rounded-[var(--radius-panel)] px-8 py-10 shadow-[var(--shadow-card)]">
      <div className="relative z-10 max-w-[540px]">
        <h1 className="text-5xl font-semibold leading-[0.98] md:text-6xl">
          Millions of cheap flights. One simple <span className="decoration-[var(--accent-yellow)] underline decoration-4 underline-offset-4">search.</span>
        </h1>
        <p className="mt-5 max-w-[360px] font-medium text-[var(--muted)]">
          Compare prices from hundreds of airlines and travel sites in seconds.
        </p>
      </div>
      <div className="wing absolute right-2 top-12 hidden h-[310px] w-[260px] rotate-[-9deg] md:block" />
      <div className="relative z-20 mt-10">
        <SearchWidget onSearch={handleSearch} />
        <TrustStrip />
      </div>
    </section>
  )
}
