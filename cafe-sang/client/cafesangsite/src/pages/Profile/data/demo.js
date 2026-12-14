import travertine from '../../../assets/account/stone-travertine.webp'
import marble from '../../../assets/account/stone-marble.webp'
import granite from '../../../assets/account/stone-granite.webp'
import crystal from '../../../assets/account/stone-crystal.webp'

export const profileDemo = { name: 'آرمان رضایی', mobile: '09120000000', email: 'arman@example.com' }

export const products = [
  { id: 'travertine', name: 'تراورتن عباس‌آباد', family: 'تراورتن', photo: travertine, price: 2850000, available: true, finish: 'چرمی', dimensions: '۴۰ × ۸۰ سانتی‌متر', thickness: '۲ سانتی‌متر' },
  { id: 'marble', name: 'مرمریت دهبید', family: 'مرمریت', photo: marble, price: 1980000, available: true, finish: 'صیقلی', dimensions: '۶۰ × ۶۰ سانتی‌متر', thickness: '۲ سانتی‌متر' },
  { id: 'granite', name: 'گرانیت مشکی نطنز', family: 'گرانیت', photo: granite, price: 2450000, available: true, finish: 'صیقلی', dimensions: '۴۰ × ۶۰ سانتی‌متر', thickness: '۲ سانتی‌متر' },
  { id: 'crystal', name: 'چینی ازنا', family: 'سنگ چینی و کریستال', photo: crystal, price: 3100000, available: false, finish: 'صیقلی', dimensions: '۶۰ × ۱۲۰ سانتی‌متر', thickness: '۲ سانتی‌متر' },
]

export const addressesDemo = [
  { id: 'home', title: 'منزل', recipient: profileDemo.name, mobile: profileDemo.mobile, province: 'تهران', city: 'تهران', address: 'خیابان نمونه، کوچهٔ معماری', plaque: '۱۲', unit: '۳', postal: '1111111111', note: '', primary: true },
  { id: 'office', title: 'دفتر کار', recipient: profileDemo.name, mobile: profileDemo.mobile, province: 'البرز', city: 'کرج', address: 'بلوار نمونه، ساختمان شمارهٔ یک', plaque: '', unit: '', postal: '2222222222', note: '', primary: false },
]

const recipient = addressesDemo[0]

export const ordersDemo = [
  { id: 'CM-1048', day: '۲۲ خرداد ۱۴۰۴', status: 'shipped', paid: true, recipient, shipping: 650000, items: [{ product: products[0], area: 24 }], carrier: 'ارسال بار سنگ' },
  { id: 'CM-1031', day: '۱۶ خرداد ۱۴۰۴', status: 'delivered', paid: true, recipient, shipping: 450000, items: [{ product: products[1], area: 12 }, { product: products[2], area: 6 }] },
  { id: 'CM-1024', day: '۸ خرداد ۱۴۰۴', status: 'processing', paid: true, recipient, shipping: 300000, items: [{ product: products[2], area: 8 }] },
  { id: 'CM-1009', day: '۲۹ اردیبهشت ۱۴۰۴', status: 'cancelled', paid: false, recipient, items: [{ product: products[3], area: 4 }] },
]

export const orderStatuses = {
  processing: 'در حال پردازش', shipped: 'ارسال‌شده', delivered: 'تحویل‌شده', cancelled: 'لغوشده',
}

export const activityTypes = ['معدن‌دار', 'کارخانه سنگ‌بری', 'تولیدکننده و فرآوری‌کننده', 'عمده‌فروش', 'خرده‌فروش', 'نمایشگاه‌دار', 'تأمین‌کننده', 'سایر']
export const stoneTypes = ['تراورتن', 'مرمریت', 'گرانیت', 'مرمر', 'سنگ چینی و کریستال', 'سنگ لایم‌استون', 'سایر سنگ‌ها']
export const provinces = ['آذربایجان شرقی', 'آذربایجان غربی', 'اردبیل', 'اصفهان', 'البرز', 'ایلام', 'بوشهر', 'تهران', 'چهارمحال و بختیاری', 'خراسان جنوبی', 'خراسان رضوی', 'خراسان شمالی', 'خوزستان', 'زنجان', 'سمنان', 'سیستان و بلوچستان', 'فارس', 'قزوین', 'قم', 'کردستان', 'کرمان', 'کرمانشاه', 'کهگیلویه و بویراحمد', 'گلستان', 'گیلان', 'لرستان', 'مازندران', 'مرکزی', 'هرمزگان', 'همدان', 'یزد']
export const sellerDemo = { name: 'آرمان رضایی', mobile: '09120000000', company: 'سنگ‌نگار نمونه', activity: 'تولیدکننده و فرآوری‌کننده', province: 'اصفهان', city: 'محمودآباد', address: 'شهرک صنعتی نمونه، قطعهٔ ۱۲', stones: ['تراورتن'], date: '۲۳ خرداد ۱۴۰۴' }

const number = new Intl.NumberFormat('fa-IR')
export const digits = value => number.format(value)
export const money = amount => digits(amount) + ' تومان'
export const subtotal = order => order.items.reduce((total, { product, area }) => total + product.price * area, 0)
export const total = order => subtotal(order) + (order.shipping ?? 0) - (order.discount ?? 0)
