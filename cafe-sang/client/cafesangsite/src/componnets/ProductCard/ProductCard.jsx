import { Action } from '../AccountUI/AccountUI.jsx'
import { money } from '../../pages/Profile/data/demo.js'

export default function ProductCard({ product, onRemove, onView }) {
  return (
    <article className="cm-product cm-panel">
      <button type="button" className="cm-product-photo" onClick={() => onView(product)} aria-label={'مشاهدهٔ ' + product.name}>
        <img src={product.photo} alt="" width="560" height="560" loading="lazy" />
      </button>
      <Action variant="icon" className="cm-heart" icon="heart" aria-label={'حذف ' + product.name + ' از علاقه‌مندی‌ها'} onClick={() => onRemove(product.id)} />
      <div className="cm-product-body">
        <p>{product.family}</p>
        <h3>{product.name}</h3>
        <div><strong>{money(product.price)}</strong><span className={product.available ? 'cm-in-stock' : 'cm-out-stock'}>{product.available ? 'موجود' : 'ناموجود'}</span></div>
        <Action variant="quiet" icon="left" iconAfter onClick={() => onView(product)}>مشاهدهٔ محصول</Action>
      </div>
    </article>
  )
}
