import { Action, Badge, PageTitle, SectionTitle, StateView } from '../../../componnets/AccountUI/AccountUI.jsx'
import OrderTimeline from '../../../componnets/OrderTimeline/OrderTimeline.jsx'
import { digits, money, orderStatuses, subtotal, total } from '../data/demo.js'
import "../Account.css"

export default function OrderDetails({ order, navigate }) {
  const back = <Action variant="outline" icon="left" iconAfter href="/account/orders" navigate={navigate}>بازگشت به سفارش‌ها</Action>
  if (!order) return <><PageTitle title="جزئیات سفارش" /><StateView title="سفارش موردنظر پیدا نشد." icon="info" action={back} /></>

  return (
    <>
      <PageTitle title={<>سفارش <bdi>{order.id}</bdi></>} action={back}>ثبت‌شده در {order.day}</PageTitle>
      <section className="cm-panel cm-detail-track">
        <SectionTitle title="پیگیری سفارش" action={<div className="cm-badges"><Badge tone={order.status}>{orderStatuses[order.status]}</Badge><Badge tone={order.paid ? 'delivered' : 'neutral'}>{order.paid ? 'پرداخت‌شده' : 'پرداخت نشده'}</Badge></div>} />
        <OrderTimeline status={order.status} />
      </section>
      <div className="cm-detail-grid">
        <section className="cm-panel cm-pad">
          <SectionTitle title="محصولات سفارش" />
          <div className="cm-detail-items">{order.items.map(({ product, area }) => (
            <article key={product.id} className="cm-detail-item">
              <img src={product.photo} alt="" width="560" height="560" loading="lazy" />
              <div><h3>{product.name}</h3><p>{product.family} · {product.finish}</p><p>{product.dimensions} · ضخامت {product.thickness}</p><small>{digits(area)} مترمربع × {money(product.price)}</small></div>
              <strong>{money(product.price * area)}</strong>
            </article>
          ))}</div>
        </section>
        <section className="cm-panel cm-pad">
          <SectionTitle title="خلاصهٔ هزینه‌ها" />
          <dl className="cm-cost">
            <div><dt>مبلغ محصولات</dt><dd>{money(subtotal(order))}</dd></div>
            {order.shipping != null && <div><dt>هزینهٔ حمل</dt><dd>{money(order.shipping)}</dd></div>}
            {order.discount != null && <div><dt>تخفیف</dt><dd>{money(order.discount)}</dd></div>}
            <div><dt>مبلغ نهایی</dt><dd>{money(total(order))}</dd></div>
          </dl>
        </section>
        {order.recipient && <section className="cm-panel cm-pad">
          <SectionTitle title="نشانی تحویل" />
          <dl className="cm-address-info"><div><dt>گیرنده</dt><dd>{order.recipient.recipient}</dd></div><div><dt>شماره تماس</dt><dd><bdi>{order.recipient.mobile}</bdi></dd></div><div><dt>نشانی</dt><dd>{order.recipient.province}، {order.recipient.city}، {order.recipient.address}</dd></div><div><dt>کد پستی</dt><dd><bdi>{order.recipient.postal}</bdi></dd></div></dl>
        </section>}
        {order.carrier && <section className="cm-panel cm-pad"><SectionTitle title="اطلاعات ارسال" /><p>{order.carrier}</p></section>}
      </div>
    </>
  )
}
