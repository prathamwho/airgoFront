import { Bell, Menu, Plane, UserRound } from 'lucide-react'

export function Logo({ onClick, tone = 'dark' }) {
  return (
    <button type="button" onClick={onClick} className={`flex items-center gap-2 font-semibold ${tone === 'light' ? 'text-white' : 'text-[var(--text-dark)]'}`}>
      <span className="grid size-8 place-items-center rounded-full bg-[var(--primary-blue)] text-white">
        <Plane size={17} />
      </span>
      AirGlobe
    </button>
  )
}

export default function Header({ onHome }) {
  return (
    <header className="container-air flex items-center justify-between py-5">
      <Logo onClick={onHome} />
      <div className="flex items-center gap-3">
        <button type="button" className="grid size-10 place-items-center rounded-[var(--radius-md)] border border-[var(--line)] bg-white text-[var(--text-dark)]">
          <Bell size={18} />
        </button>
        <button type="button" className="flex items-center gap-2 rounded-[var(--radius-md)] border border-[var(--line)] bg-white px-4 py-2 text-sm font-medium text-[var(--text-dark)]">
          <UserRound size={17} />
          Log in
        </button>
        <button type="button" className="grid size-10 place-items-center rounded-[var(--radius-md)] border border-[var(--line)] bg-white">
          <Menu size={21} />
        </button>
      </div>
    </header>
  )
}
