const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const mobilePattern = /^09[0-9]{9}$/

export const mobileFormatError = 'شماره موبایل باید ۱۱ رقمی باشد و با ۰۹ شروع شود.'

function value(form, name) {
  return String(form.get(name) ?? '')
}

function normalizeDigits(text) {
  return text.replace(/[۰-۹٠-٩]/g, digit => {
    const zero = digit >= '۰' ? '۰' : '٠'
    return String(digit.charCodeAt(0) - zero.charCodeAt(0))
  })
}

export function limitDigits(text, length) {
  return normalizeDigits(text).replace(/[^0-9]/g, '').slice(0, length)
}

export function isValidMobile(mobile) {
  return mobilePattern.test(normalizeDigits(mobile))
}

export function validateLogin(form) {
  const errors = {}
  if (!value(form, 'identifier').trim()) errors.identifier = 'نام کاربری یا ایمیل را وارد کنید.'
  if (!value(form, 'password').trim()) errors.password = 'رمز عبور را وارد کنید.'
  return errors
}

export function validateRegister(formData) {
  const values = formData instanceof FormData
    ? Object.fromEntries(formData.entries())
    : formData

  const errors = {}

  if (!values.name?.trim()) {
    errors.name = 'نام و نام خانوادگی را وارد کنید.'
  }

  const mobile = values.mobile || values.phone

  if (!mobile?.trim()) {
    errors.phone = 'شماره موبایل را وارد کنید.'
  } else if (!isValidMobile(mobile)) {
    errors.phone = mobileFormatError
  }

  if (!values.password?.trim()) {
    errors.password = 'رمز عبور را وارد کنید.'
  } else if (values.password.length < 8) {
    errors.password = 'رمز عبور باید حداقل ۸ کاراکتر باشد.'
  }

  if (!values.confirmPassword?.trim()) {
    errors.confirmPassword = 'تکرار رمز عبور را وارد کنید.'
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = 'تکرار رمز عبور باید با رمز عبور یکسان باشد.'
  }

  return errors
}

