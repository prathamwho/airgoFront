import { Bell, Menu, Plane, UserRound } from 'lucide-react'

export function Logo({ onClick, tone = 'dark' }) {
  const className = `flex items-center gap-2 font-semibold ${tone === 'light' ? 'text-white' : 'text-[var(--text-dark)]'}`
  const content = (
    <>
      <span className="grid size-8 place-items-center rounded-full bg-[var(--primary-blue)] text-white">
        <Plane size={17} />
      </span>
      AirGlobe
    </>
  )

  if (!onClick) {
    return <span className={className}>{content}</span>
  }

  return (
    <button type="button" onClick={onClick} className={className}>
      {content}
    </button>
  )
}

export default function Header({ onHome }) {
  const disabledTitle = 'Coming soon'

  return (
    <header className="container-air flex items-center justify-between py-5">
      <Logo onClick={onHome} />
      <div className="flex items-center gap-3">
        <button type="button" disabled title={disabledTitle} className="grid size-10 cursor-not-allowed place-items-center rounded-[var(--radius-md)] border border-[var(--line)] bg-white text-[var(--muted)] opacity-70">
          <Bell size={18} />
        </button>
        <button type="button" disabled title={disabledTitle} className="flex cursor-not-allowed items-center gap-2 rounded-[var(--radius-md)] border border-[var(--line)] bg-white px-4 py-2 text-sm font-medium text-[var(--muted)] opacity-70">
          <UserRound size={17} />
          Log in
        </button>
        <button type="button" disabled title={disabledTitle} className="grid size-10 cursor-not-allowed place-items-center rounded-[var(--radius-md)] border border-[var(--line)] bg-white text-[var(--muted)] opacity-70">
          <Menu size={21} />
        </button>
      </div>
    </header>
  )
}
