import { Logo } from '../../layout/Header'

export default function Footer() {
  return (
    <footer className="mt-10 rounded-t-[32px] bg-[#06213D] py-10 text-white">
      <div className="container-air grid gap-8 md:grid-cols-4">
        <div>
          <Logo tone="light" />
          <p className="mt-4 text-sm font-medium text-white/70">Your journey, simplified. Millions of flights. One simple search.</p>
        </div>
        {['Help', 'Cookie policy', 'Explore'].map((title) => (
          <div key={title}>
            <h3 className="font-semibold">{title}</h3>
            <div className="mt-4 grid gap-3 text-sm font-medium text-white/70">
              {['Privacy Settings', 'Login', 'Terms of service', 'Company Details'].map((link) => (
                <button key={link} type="button" disabled title="Footer navigation will be enabled after route setup" className="w-fit cursor-not-allowed text-left opacity-60">{link}</button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </footer>
  )
}
