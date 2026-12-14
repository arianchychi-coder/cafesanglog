
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  Action,
  Badge,
  Icon,
  PageTitle,
  StateView
} from '../../../componnets/AccountUI/AccountUI.jsx'

import {
  digits,
  money,
  orderStatuses,
  total
} from '../data/demo.js'

import { shopUrl } from '../routes.js'
import { useAccount } from '../Context/AccountContext.jsx'

import '../Account.css'


function OrderCard({ order }) {
  const navigate = useNavigate()

  return (
    <article className="cm-panel cm-order">

      <header className="cm-order-head">
        <div>
          <h2><bdi>{order.id}</bdi></h2>
          <small>{order.day}</small>
        </div>

        <div>
          <Badge tone={order.status}>
            {orderStatuses[order.status]}
          </Badge>

          <Badge tone={order.paid ? 'delivered' : 'neutral'}>
            {order.paid ? 'پرداخت‌شده' : 'پرداخت نشده'}
          </Badge>
        </div>
      </header>

      <div className="cm-order-body">

        <div className="cm-order-products">
          {order.items.map(({ product, area }) => (
            <div key={product.id}>
              <img
                src={product.photo}
                alt=""
                width="560"
                height="560"
                loading="lazy"
              />

              <span>
                <strong>{product.name}</strong>
                <small>{digits(area)} مترمربع</small>
              </span>
            </div>
          ))}
        </div>

        <div className="cm-order-action">
          <span>
            <small>مبلغ کل</small>
            <strong>{money(total(order))}</strong>
          </span>

          <Action
            href={'/account/orders/' + order.id}
            navigate={navigate}
            variant="outline"
            icon="left"
            iconAfter
          >
            مشاهدهٔ جزئیات
          </Action>
        </div>

      </div>
    </article>
  )
}


export default function Orders() {

  const { state } = useAccount()

  const navigate = useNavigate()

  const orders = state.orders || []

  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('')

  const term = query.trim().toLocaleLowerCase('fa')
    .replace(/[۰-۹٠-٩]/g, char =>
      String(char.charCodeAt(0) & 15)
    )

  const filtered = orders.filter(order =>
    (!status || order.status === status) && (
      order.id.toLowerCase().includes(term) ||
      order.items.some(({ product }) =>
        product.name.toLocaleLowerCase('fa').includes(term)
      )
    )
  )

  return (
    <>
      <PageTitle title="سفارش‌های من">
        {digits(orders.length)} سفارش ثبت‌شده
      </PageTitle>

      {!orders.length ? (

        <StateView
          title="هنوز سفارشی ثبت نکرده‌اید."
          action={
            <Action
              href={shopUrl}
              icon="up"
              iconAfter
            >
              مشاهدهٔ محصولات
            </Action>
          }
        />

      ) : (

        <>
          <div className="cm-panel cm-filters">

            <label>
              <Icon name="search" />

              <input
                type="search"
                aria-label="جست‌وجوی سفارش"
                placeholder="نام سنگ یا شمارهٔ سفارش"
                value={query}
                onChange={event => setQuery(event.target.value)}
              />
            </label>

            <label>
              <Icon name="filter" />

              <select
                aria-label="وضعیت سفارش"
                value={status}
                onChange={event => setStatus(event.target.value)}
              >
                <option value="">همهٔ سفارش‌ها</option>

                {Object.entries(orderStatuses).map(([value, label]) => (
                  <option value={value} key={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>

          </div>

          {filtered.length ? (

            <div className="cm-order-list">
              {filtered.map(order => (
                <OrderCard
                  key={order.id}
                  order={order}
                />
              ))}
            </div>

          ) : (

            <StateView
              icon="search"
              title="سفارشی با این مشخصات پیدا نشد."
              action={
                <Action
                  variant="outline"
                  onClick={() => {
                    setQuery('')
                    setStatus('')
                  }}
                >
                  پاک کردن فیلترها
                </Action>
              }
            />

          )}
        </>
      )}
    </>
  )
}
