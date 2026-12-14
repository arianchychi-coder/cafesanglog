
import { useAccount } from '../Context/AccountContext.jsx'

import {
  Action,
  PageTitle,
  StateView
} from '../../../componnets/AccountUI/AccountUI.jsx'

import ProductCard from '../../../componnets/ProductCard/ProductCard.jsx'

import { digits } from '../data/demo.js'
import { shopUrl } from '../routes.js'


export default function Favorites() {

  const { state, onProduct } = useAccount()

  const favorites = state.favorites || []

  return (
    <>
      <PageTitle title="علاقه‌مندی‌ها">
        {digits(favorites.length)} محصول ذخیره‌شده
      </PageTitle>

      {favorites.length ? (

        <div className="cm-products">

          {favorites.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onRemove={state.removeFavorite}
              onView={onProduct}
            />
          ))}

        </div>

      ) : (

        <StateView
          icon="heart"
          title="هنوز محصولی به علاقه‌مندی‌های خود اضافه نکرده‌اید."
          action={
            <Action
              href={shopUrl}
              icon="up"
              iconAfter
            >
              مشاهدهٔ سنگ‌ها
            </Action>
          }
        />

      )}
    </>
  )
}
