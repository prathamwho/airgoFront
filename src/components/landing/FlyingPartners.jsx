export default function FlyingPartners() {
  const partners = ['Air India', 'Air India Express', 'Etihad Airways', 'Malaysia Airlines']

  return (
    <section className="container-air mt-6 rounded-[var(--radius-panel)] bg-white p-8 shadow-[var(--shadow-card)]">
      <h2 className="text-2xl font-semibold">Experience Flying with our Airline Partners</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-4">
        {partners.map((partner, index) => (
          <article key={partner} className="card overflow-hidden">
            <div className="relative h-24 bg-gradient-to-br from-[var(--blue-900)] via-[var(--blue-700)] to-white p-4 text-white">
              <p className="max-w-[110px] text-lg font-semibold leading-tight">{partner}</p>
              <div className="absolute bottom-3 right-3 h-8 w-24 rounded-full bg-white/90 shadow-[var(--shadow-soft)]" />
              <div className="absolute bottom-5 right-7 h-3 w-12 rounded-full" style={{ background: index % 2 === 0 ? 'var(--accent-yellow)' : 'var(--danger)' }} />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
