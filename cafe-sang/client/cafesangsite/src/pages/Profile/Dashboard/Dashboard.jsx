
import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

import hero from '../../../assets/account/dashboard-hero.webp'
import heroMobile from '../../../assets/account/dashboard-hero-mobile.webp'

import { accountLinks, shopUrl } from '../routes.js'
import { digits, total, money, orderStatuses } from '../data/demo.js'

import {
  Action,
  Badge,
  Icon,
  SectionTitle,
  StateView
} from '../../../componnets/AccountUI/AccountUI.jsx'

import OrderTimeline from '../../../componnets/OrderTimeline/OrderTimeline.jsx'
import ProductCard from '../../../componnets/ProductCard/ProductCard.jsx'

import { useAccount } from '../Context/AccountContext.jsx'

import '../Account.css'


export default function Dashboard() {

  const navigate = useNavigate()

  const { state, onProduct } = useAccount()

  const {
    profile,
    orders = [],
    favorites = [],
    addresses = [],
    removeFavorite
  } = state

  const recent = orders[0]

  const scope = useRef(null)


  useEffect(() => {

    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const observer = new IntersectionObserver(entries => {

      for (const entry of entries) {

        if (entry.isIntersecting) {
          entry.target.dataset.entered = 'true'
          observer.unobserve(entry.target)
        }

      }

    }, { threshold: 0.12 })

    scope.current
      ?.querySelectorAll('[data-reveal]')
      .forEach(element => observer.observe(element))

    return () => observer.disconnect()

  }, [])


  return (

    <div className="cm-dashboard" ref={scope}>

      {/* Hero */}

      <section className="cm-hero" aria-labelledby="cm-welcome">

        <picture>

          <source
            media="(max-width: 700px)"
            srcSet={heroMobile}
          />

          <img
            src={hero}
            width="2172"
            height="724"
            alt=""
            fetchPriority="high"
          />

        </picture>


        <div className="cm-hero-copy">

          <span className="cm-eyebrow">
            پیشخوان مشتریان
          </span>

          <h1 id="cm-welcome" tabIndex="-1">
            به کافه معدن خوش آمدید،
            <br />
            {profile?.name?.split(/\s+/)[0] || 'کاربر'}.
          </h1>

          <p>
            سفارش‌ها، علاقه‌مندی‌ها و اطلاعات حساب‌تان را یک‌جا مدیریت کنید.
          </p>

          <Action
            href="/account/orders"
            onClick={() => navigate('/account/orders')}
            icon="left"
            iconAfter
            variant="hero-link"
          >
            سفارش‌های من
          </Action>

        </div>

      </section>


      {/* Account Overview */}

      <section
        aria-label="خلاصهٔ حساب"
        className="cm-overview"
      >

        {[orders.length, favorites.length, addresses.length].map((count, index) => {

          const item = accountLinks[index + 1]

          return (

            <button
              key={item.path}
              type="button"
              className="cm-overview-card cm-panel"
              onClick={() => navigate(item.path)}
              style={{ '--entry-index': index }}
            >

              <span className="cm-overview-icon">
                <Icon name={item.icon} />
              </span>

              <span>
                <span>{item.title}</span>
                <strong>{digits(count)}</strong>
              </span>

              <Icon name="left" />

            </button>

          )

        })}

      </section>


      {/* Dashboard Columns */}

      <div className="cm-dashboard-columns">


        {/* Latest Order */}

        <section className="cm-latest">

          <SectionTitle
            title="آخرین سفارش"
            action={
              <Action
                href="/account/orders"
                onClick={() => navigate('/account/orders')}
                variant="quiet"
                icon="left"
                iconAfter
              >
                همهٔ سفارش‌ها
              </Action>
            }
          />


          {recent ? (

            <div className="cm-panel cm-latest-card">

              <div className="cm-latest-product">

                <img
                  src={recent.items?.[0]?.product?.photo}
                  alt=""
                  width="560"
                  height="560"
                />

                <div>

                  <h3>
                    {recent.items?.[0]?.product?.name}
                  </h3>

                  <p>
                    <bdi>{recent.id}</bdi>
                    {' · '}
                    {recent.day}
                  </p>

                </div>

                <Badge tone={recent.status}>
                  {orderStatuses[recent.status]}
                </Badge>

              </div>


              <OrderTimeline status={recent.status} />


              <div className="cm-latest-footer">

                <div>

                  <small>
                    {digits(
                      recent.items.reduce(
                        (sum, item) => sum + item.area,
                        0
                      )
                    )}
                    {' '}مترمربع
                  </small>

                  <strong>
                    {money(total(recent))}
                  </strong>

                </div>

                <Action
                  href={'/account/orders/' + recent.id}
                  onClick={() => navigate('/account/orders/' + recent.id)}
                  variant="outline"
                  icon="left"
                  iconAfter
                >
                  مشاهدهٔ جزئیات
                </Action>

              </div>

            </div>

          ) : (

            <StateView
              title="هنوز سفارشی ثبت نکرده‌اید."
              action={
                <Action
                  href={shopUrl}
                  variant="outline"
                >
                  مشاهدهٔ محصولات
                </Action>
              }
            />

          )}

        </section>


        {/* Quick Access */}

        <section className="cm-quick">

          <SectionTitle title="دسترسی سریع" />

          <div className="cm-panel cm-quick-list">

            {[
              'مشاهدهٔ سفارش‌ها',
              'محصولات مورد علاقه',
              'مدیریت آدرس‌ها',
              'ویرایش اطلاعات حساب'
            ].map((label, index) => {

              const link = accountLinks[index + 1]

              return (

                <button
                  key={link.path}
                  type="button"
                  onClick={() => navigate(link.path)}
                >

                  <span>
                    <Icon name={link.icon} />
                    {label}
                  </span>

                  <Icon name="chevron" />

                </button>

              )

            })}

          </div>

        </section>

      </div>


      {/* Favorites */}

      <section
        className="cm-dashboard-favorites"
      >

        <SectionTitle
          title="علاقه‌مندی‌های اخیر"
          action={
            <Action
              href="/account/favorites"
              onClick={() => navigate('/account/favorites')}
              variant="quiet"
              icon="left"
              iconAfter
            >
              مشاهدهٔ همه
            </Action>
          }
        />


        {favorites.length ? (

          <div className="cm-products">

            {favorites.slice(0, 4).map(product => (

              <ProductCard
                key={product.id}
                product={product}
                onRemove={removeFavorite}
                onView={onProduct}
              />

            ))}

          </div>

        ) : (

          <StateView
            icon="heart"
            title="هنوز محصولی ذخیره نکرده‌اید."
            action={
              <Action
                href={shopUrl}
                variant="outline"
              >
                مشاهدهٔ سنگ‌ها
              </Action>
            }
          />

        )}

      </section>

    </div>

  )
}
