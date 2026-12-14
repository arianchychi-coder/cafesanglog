import { useState } from 'react'
import { Send } from 'lucide-react'

const fields = [
  { name: 'name', label: 'نام و نام خانوادگی', autoComplete: 'name', maxLength: 100 },
  { name: 'phone', label: 'شماره موبایل', type: 'tel', inputMode: 'numeric', autoComplete: 'tel-national', maxLength: 11 },
  { name: 'subject', label: 'عنوان تیکت', maxLength: 120 },
  { name: 'email', label: 'ایمیل', optional: true, type: 'email', autoComplete: 'email', maxLength: 160 },
  { name: 'message', label: 'متن درخواست', multiline: true, maxLength: 2000 },
]

function toLatinDigits(value) {
  return value
    .replace(/[۰-۹]/g, digit => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, digit => String(digit.charCodeAt(0) - 0x0660))
}

function validate(name, value) {
  switch (name) {
    case 'name':
      return value.length >= 2 ? '' : 'نام و نام خانوادگی را وارد کنید.'
    case 'subject':
      return value ? '' : 'عنوان تیکت را وارد کنید.'
    case 'phone':
      return /^09[0-9]{9}$/.test(toLatinDigits(value)) ? '' : 'شماره موبایل باید با ۰۹ شروع شود و ۱۱ رقم داشته باشد.'
    case 'email':
      return !value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : 'نشانی ایمیل معتبر وارد کنید.'
    case 'message':
      return value.length >= 5 ? '' : 'متن درخواست را در حداقل ۵ نویسه بنویسید.'
    default:
      return ''
  }
}

function TicketField({ field, error, onChange }) {
  const { name, label, type, optional, multiline, autoComplete, maxLength, inputMode } = field
  const id = `request-${name}`
  const props = {
    id,
    name,
    required: !optional,
    onChange: event => onChange(name, event.target.value),
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `${id}-error` : undefined,
    autoComplete,
  }

  return (
    <div className={`ticket-field${multiline ? ' ticket-field-wide' : ''}`}>
      <label htmlFor={id}>{label}{optional && <span> (اختیاری)</span>}</label>
      {multiline ? (
        <textarea {...props} rows={3} maxLength={maxLength} />
      ) : (
        <input {...props} type={type ?? 'text'} inputMode={inputMode} maxLength={maxLength} dir={type ? 'ltr' : 'auto'} />
      )}
      {error && <span className="field-error" id={`${id}-error`}>{error}</span>}
    </div>
  )
}

export default function TicketForm() {
  const [errors, setErrors] = useState({})
  const [checked, setChecked] = useState(false)

  function changeField(name, value) {
    setErrors(current => current[name] ? { ...current, [name]: validate(name, value.trim()) } : current)
    setChecked(false)
  }

  function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const values = new FormData(form)
    const nextErrors = {}

    for (const { name } of fields) {
      const error = validate(name, values.get(name)?.trim() ?? '')
      if (error) nextErrors[name] = error
    }

    setErrors(nextErrors)
    const firstInvalid = Object.keys(nextErrors)[0]
    setChecked(!firstInvalid)

    if (firstInvalid) form.elements.namedItem(firstInvalid)?.focus()
  }

  return (
    <section className="ticket-card" aria-labelledby="ticket-title" data-reveal>
      <h2 id="ticket-title">ثبت درخواست</h2>
      <form className="ticket-form" noValidate onSubmit={submit}>
        <div className="ticket-fields">
          {fields.map(field => (
            <TicketField key={field.name} field={field} error={errors[field.name]} onChange={changeField} />
          ))}
        </div>
        <button type="submit" className="primary-button">
          ارسال درخواست
          <Send size={17} aria-hidden="true" />
        </button>
      </form>
      <div className="ticket-status" role="status">
        {checked && <p>این فرم نمایشی است. برای ارسال درخواست از راه‌های ارتباطی همین صفحه استفاده کنید.</p>}
      </div>
    </section>
  )
}
