import { CheckCircle2 } from 'lucide-react'
import { tripSummary } from '../../data'
import Modal from '../common/Modal'
import { InfoBox } from './BookingShared'

export default function PaymentSuccessModal({ close }) {
  return (
    <Modal close={close}>
      <div className="mx-auto max-w-[560px] p-10 text-center">
        <CheckCircle2 className="mx-auto text-[var(--success)]" size={90} />
        <h2 className="mt-5 text-4xl font-semibold">Payment complete</h2>
        <p className="mt-3 font-medium text-[var(--muted)]">
          Your booking is confirmed. The e-ticket and confirmation email are ready.
        </p>
        <div className="mt-6 grid gap-3 text-left">
          <InfoBox title="Flight Summary" text="New Delhi (DEL) -> Bengaluru (BLR)" />
          <InfoBox title="Traveller Summary" text={`${tripSummary.traveller} - Seat ${tripSummary.seat} - ${tripSummary.meal}`} />
        </div>
        <button type="button" className="btn-primary mt-8 w-full" onClick={close}>Continue to booking confirmation</button>
      </div>
    </Modal>
  )
}
