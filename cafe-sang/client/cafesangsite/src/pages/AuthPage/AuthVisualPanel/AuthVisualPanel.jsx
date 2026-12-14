import showroom from '../../../assets/login-showroom.webp'
import showroomMobile from '../../../assets/login-showroom-mobile.webp'
import showroomTablet from '../../../assets/login-showroom-tablet.webp'
import quarry from '../../../assets/register-quarry.webp'
import quarryMobile from '../../../assets/register-quarry-mobile.webp'
import quarryTablet from '../../../assets/register-quarry-tablet.webp'
import { Icon } from '../AuthFields/AuthFields'

const compactMedia = '(max-width: 700px), (max-width: 1180px) and (orientation: portrait), (max-width: 1180px) and (max-height: 540px)'

const visuals = {
  showroom: {
    image: showroom,
    mobile: showroomMobile,
    tablet: showroomTablet,
    alt: 'اسلب‌های مرمر روشن و تیره در نمایشگاه سنگ',
    benefits: [
      ['tag', 'استعلام قیمت آنلاین'],
      ['layers', 'دسترسی به محصولات'],
      ['truck', 'پیگیری سفارشات'],
    ],
  },
  quarry: {
    image: quarry,
    mobile: quarryMobile,
    tablet: quarryTablet,
    alt: 'بلوک‌های برش‌خوردهٔ سنگ تراورتن در معدن',
    benefits: [
      ['bolt', 'عضویت سریع و آسان'],
      ['gift', 'دریافت پیشنهادهای ویژه'],
      ['layers', 'مدیریت سفارشات'],
    ],
  },
}

export default function AuthVisualPanel({ visual }) {
  return (
    <aside className="auth-visual" aria-label="مزیت‌های حساب کاربری">
      {Object.entries(visuals).map(([name, asset]) => (
        <picture key={name} className={'auth-visual-image' + (visual === name ? ' is-current' : '')}
          aria-hidden={visual !== name ? true : undefined}>
          <source
            media={compactMedia}
            srcSet={asset.mobile + ' 720w, ' + asset.tablet + ' 1240w'}
            sizes="(max-width: 500px) calc(100vw - 28px), (max-width: 600px) 475px, (max-height: 540px) 550px, (max-width: 654px) calc(100vw - 34px), 620px"
            width="1240"
            height="440"
          />
          <img src={asset.image} alt={asset.alt} width="1024" height="1536"
            loading={visual === name ? 'eager' : 'lazy'} decoding="async" />
        </picture>
      ))}
      <ul className="auth-benefits" key={visual}>
        {visuals[visual].benefits.map(([icon, text]) => (
          <li key={icon}><span className="auth-benefit-icon"><Icon name={icon} /></span>{text}</li>
        ))}
      </ul>
    </aside>
  )
}
