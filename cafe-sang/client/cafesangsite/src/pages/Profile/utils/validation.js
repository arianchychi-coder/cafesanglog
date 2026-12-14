import { isValidMobile, limitDigits } from '../../../pages/AuthPage/AuthValidation/authValidation'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const phoneDigits = value => limitDigits(value, 11)
export const postalDigits = value => limitDigits(value, 10)

function checkRequired(values, fields) {
  const errors = {}
  for (const [key, label] of Object.entries(fields)) {
    if (!String(values[key] ?? '').trim()) errors[key] = label + ' را وارد کنید.'
  }
  return errors
}

export function validateProfile(values) {
  const errors = checkRequired(values, { name: 'نام و نام خانوادگی' })
  if (!isValidMobile(values.mobile)) errors.mobile = 'شماره موبایل باید با ۰۹ شروع شود و ۱۱ رقم داشته باشد.'
  if (values.email && !emailPattern.test(values.email.trim())) errors.email = 'ایمیل را با قالب معتبر وارد کنید.'
  return errors
}

export function validateAddress(values) {
  const errors = checkRequired(values, { title: 'عنوان آدرس', recipient: 'نام گیرنده', province: 'استان', city: 'شهر', address: 'نشانی کامل' })
  if (!isValidMobile(values.mobile)) errors.mobile = 'شماره موبایل معتبر ۱۱ رقمی وارد کنید.'
  if (values.postal.length !== 10) errors.postal = 'کد پستی باید ۱۰ رقمی باشد.'
  return errors
}

export function validatePassword(values) {
  const errors = {}
  if (!values.current.trim()) errors.current = 'رمز فعلی را وارد کنید.'
  if (values.next.length < 8 || !values.next.trim()) errors.next = 'رمز جدید باید حداقل ۸ کاراکتر داشته باشد.'
  if (!values.confirmation || values.confirmation !== values.next) errors.confirmation = 'تکرار رمز با رمز جدید یکسان نیست.'
  return errors
}

export function validateSeller(values) {
  const errors = checkRequired(values, { name: 'نام و نام خانوادگی', company: 'نام کسب‌وکار', activity: 'نوع فعالیت', province: 'استان', city: 'شهر', address: 'نشانی محل فعالیت' })
  if (!isValidMobile(values.mobile)) errors.mobile = 'شماره موبایل معتبر ۱۱ رقمی وارد کنید.'
  if (values.activity === 'سایر' && !values.otherActivity.trim()) errors.otherActivity = 'نوع فعالیت را توضیح دهید.'
  if (!values.stones.length) errors.stones = 'دست‌کم یک نوع سنگ انتخاب کنید.'
  if (values.stones.includes('سایر سنگ‌ها') && !values.otherStone.trim()) errors.otherStone = 'نوع سنگ یا محصول را بنویسید.'
  if (!values.agreement) errors.agreement = 'پذیرش شرایط همکاری الزامی است.'
  return errors
}