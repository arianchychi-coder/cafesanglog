import { Icon } from '../AccountUI/AccountUI'

const stages = [
  ['ثبت سفارش', 'box'], ['تأیید پرداخت', 'card'], ['آماده‌سازی', 'layers'], ['ارسال', 'truck'], ['تحویل', 'check'],
]
const progress = { processing: 2, shipped: 3, delivered: 4 }

export default function OrderTimeline({ status }) {
  if (status === 'cancelled') return <p className="cm-cancelled"><Icon name="info" /> این سفارش لغو شده است.</p>
  const active = progress[status]
  return (
    <ol className="cm-timeline" aria-label="مراحل سفارش">
      {stages.map(([label, icon], index) => (
        <li key={label} data-state={index < active ? 'done' : index === active ? 'current' : 'pending'}
          aria-current={index === active ? 'step' : undefined}>
          <span className="cm-step-icon"><Icon name={index < active ? 'check' : icon} /></span>
          <span>{label}</span>
        </li>
      ))}
    </ol>
  )
}
