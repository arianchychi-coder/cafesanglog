import { useEffect, useState } from 'react'
import AccountLayout from '../../pages/Profile/layouts/AccountLayout.jsx'
import Dashboard from '../../pages/Profile/Dashboard/Dashboard.jsx'
import Orders from '../../pages/Profile/Orders/Orders.jsx'
import OrderDetails from '../../pages/Profile/OrderDetails/OrderDetails.jsx'
import Favorites from '../../pages/Profile/Favorites/Favorites.jsx'
import Addresses from '../../pages/Profile/Addresses/Addresses.jsx'
import Profile from '../../pages/Profile/Profile/Profile.jsx'
import SellerApplication from '../../pages/Profile/SellerApplication/SellerApplication.jsx'
import { Action, Badge, Dialog, PageTitle, Skeleton, StateView } from '../../componnets/AccountUI/AccountUI.jsx'
import { useAccountState } from './hooks/useAccountState.js'
import { money } from './data/demo.js'
import { sellerPath } from './routes.js'
import "./Account.css"

export default function Account({ route, navigate, termsUrl }) {
  const [fixture] = useState(() => new URLSearchParams(window.location.search).get('demo'))
  const [variant, setVariant] = useState(fixture)
  const [product, setProduct] = useState(null)
  const state = useAccountState(fixture)

  useEffect(() => {
    const robots = document.createElement('meta')
    robots.name = 'robots'
    robots.content = 'noindex, nofollow'
    document.head.append(robots)
    return () => robots.remove()
  }, [])

  useEffect(() => {
    if (variant !== 'loading') return
    const timer = window.setTimeout(() => setVariant(null), 1400)
    return () => window.clearTimeout(timer)
  }, [variant])
  return (
    <AccountLayout route={route} profile={state.profile} navigate={navigate}>
      {variant === 'loading' ? <><PageTitle title={route.title} /><Skeleton /></>
        : variant === 'error' ? <><PageTitle title={route.title} /><StateView icon="info" title="دریافت اطلاعات با مشکل روبه‌رو شد."
          action={<Action onClick={() => setVariant('loading')}>تلاش دوباره</Action>} /></>
          : <AccountContent route={route} state={state} fixture={fixture} navigate={navigate} onProduct={setProduct} termsUrl={termsUrl} />}
      <footer className="cm-demo-note">داده‌ها و تصاویر محصولات در این پنل نمونه‌اند.</footer>
      {product && (
        <Dialog title={product.name} onDismiss={() => setProduct(null)}>
          <div className="cm-product-preview">
            <img src={product.photo} alt={'نمونهٔ بافت ' + product.family} width="560" height="560" />
            <div><Badge tone={product.available ? 'delivered' : 'neutral'}>{product.available ? 'موجود در نمونه' : 'ناموجود در نمونه'}</Badge>
              <dl className="cm-address-info"><div><dt>دسته‌بندی</dt><dd>{product.family}</dd></div><div><dt>ابعاد</dt><dd>{product.dimensions}</dd></div><div><dt>فرآوری</dt><dd>{product.finish}</dd></div><div><dt>قیمت نمونه</dt><dd>{money(product.price)}</dd></div></dl>
            </div>
          </div>
        </Dialog>
      )}
    </AccountLayout>
  )
}
