import { Action, Badge, Icon } from '../AccountUI/AccountUI'

const statuses = {
  review: { title: 'درخواست شما در حال بررسی است.', label: 'در انتظار بررسی', icon: 'clock', tone: 'processing', description: 'در این حالت، تیم کافه معدن اطلاعات کسب‌وکار و محصولات را بررسی می‌کند.' },
  incomplete: { title: 'درخواست نیاز به تکمیل اطلاعات دارد.', label: 'نیازمند تکمیل', icon: 'edit', tone: 'processing', description: 'نوع سنگ‌های قابل عرضه و توضیحات مربوط به فرآوری را به‌روزرسانی کنید.' },
  approved: { title: 'درخواست فروشندگی شما تأیید شده است.', label: 'تأییدشده', icon: 'check', tone: 'delivered', description: 'در این مرحله هماهنگی همکاری با مجموعه شروع می‌شود.' },
  declined: { title: 'درخواست فروشندگی در این مرحله تأیید نشده است.', label: 'تأیید نشده', icon: 'info', tone: 'neutral', description: 'وضعیت فعلی بررسی درخواست را در این بخش مشاهده می‌کنید.' },
}

export default function SellerApplicationStatus({ status, application, onEdit, navigate }) {
  const { title, label, icon, tone, description } = statuses[status]
  return (
    <section className="cm-panel cm-pad cm-seller-status">
      <span className={'cm-state-icon cm-status-' + tone}><Icon name={icon} /></span>
      <span className="cm-eyebrow">وضعیت نمونهٔ درخواست</span>
      <h2>{title}</h2>
      <Badge tone={tone}>{label}</Badge>
      <p>{description}</p>
      <dl className="cm-address-info">
        <div><dt>نام مجموعه</dt><dd>{application.company}</dd></div>
        <div><dt>نوع فعالیت</dt><dd>{application.activity}</dd></div>
        <div><dt>محل فعالیت</dt><dd>{application.province}، {application.city}</dd></div>
        {application.date && <div><dt>تاریخ نمونهٔ ثبت</dt><dd>{application.date}</dd></div>}
      </dl>
      {status === 'incomplete' && <ul><li>نوع و جزئیات فرآوری محصولات</li><li>توضیحات تکمیلی فعالیت مجموعه</li></ul>}
      <div className="cm-dialog-actions"><Action variant="outline" href="/account" navigate={navigate}>بازگشت به حساب کاربری</Action>
        {status === 'incomplete' && <Action icon="edit" onClick={onEdit}>تکمیل اطلاعات</Action>}</div>
    </section>
  )
}
