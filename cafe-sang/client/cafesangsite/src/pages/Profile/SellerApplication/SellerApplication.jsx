import { useState } from 'react'
import photo from '../../../assets/account/seller-application.webp'
import mobilePhoto from '../../../assets/account/seller-application-mobile.webp'
import { Icon, PageTitle } from '../../../componnets/AccountUI/AccountUI.jsx'
import SellerApplicationForm from '../../../componnets/SellerApplicationForm/SellerApplicationForm.jsx'
import SellerApplicationStatus from '../../../componnets/SellerApplicationStatus/SellerApplicationStatus.jsx'
import { sellerDemo } from '../data/demo.js'
import "../Account.css"

const benefits = ['دسترسی به بازار تخصصی سنگ', 'معرفی محصولات به مشتریان جدید', 'امکان عرضهٔ محصولات در فروشگاه', 'توسعهٔ همکاری تجاری']

export default function SellerApplication({ state, fixture, navigate, termsUrl }) {
  const [editing, setEditing] = useState(false)
  const status = ['review', 'incomplete', 'approved', 'declined'].includes(fixture) ? fixture : null
  return (
    <>
      <PageTitle title="درخواست فروشندگی">همکاری با فروشگاه تخصصی سنگ کافه معدن</PageTitle>
      <div className="cm-seller-layout">
        {status && !editing ? <SellerApplicationStatus status={status} application={sellerDemo} onEdit={() => setEditing(true)} navigate={navigate} />
          : <SellerApplicationForm profile={state.profile} prefill={editing ? sellerDemo : undefined} navigate={navigate} termsUrl={termsUrl} />}
        <aside className="cm-seller-intro">
          <picture><source media="(max-width: 1023px)" srcSet={mobilePhoto} /><img src={photo} width="920" height="1380" alt="" /></picture>
          <div>
            <span className="cm-promo-icon"><Icon name="store" /></span>
            <h2>فروشنده کافه معدن شوید</h2>
            <p>اگر در زمینهٔ تولید، فرآوری یا فروش سنگ فعالیت می‌کنید، درخواست همکاری خود را ثبت کنید تا تیم کافه معدن آن را بررسی کند.</p>
            <ul>{benefits.map(benefit => <li key={benefit}><Icon name="check" />{benefit}</li>)}</ul>
          </div>
        </aside>
      </div>
    </>
  )
}
