import { Sparkles, X } from 'lucide-react'
import Modal from '../common/Modal'

export default function PromoSuccessModal({ close }) {
  return (
    <Modal close={close}>
      <div className="mx-auto max-w-[520px] p-10 text-center">
        <button type="button" className="ml-auto block" onClick={close}><X /></button>
        <div className="mx-auto grid size-40 place-items-center rounded-full bg-[var(--blue-400)] text-[var(--primary-blue)]"><Sparkles size={70} /></div>
        <p className="mx-auto mt-6 w-fit rounded-[var(--radius-md)] bg-[var(--blue-400)] px-5 py-3 text-lg font-semibold text-[var(--primary-blue)]">AGTRIP25 applied!</p>
        <h2 className="mt-5 text-4xl font-semibold">Smart move, great choice.</h2>
        <p className="mt-3 font-medium text-[var(--muted)]">You saved more on this booking. Now go make those travel plans happen.</p>
        <button type="button" className="btn-outline mt-8 w-full" onClick={close}>Cool, continue</button>
      </div>
    </Modal>
  )
}
