import { useEffect, useId, useRef, useState } from 'react'

import "../AuthPage.css"

const iconPaths = {
  user: <><circle cx="12" cy="7" r="4" /><path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2Z" /></>,
  lock: <><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3" /></>,
  eye: <><path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6Z" /><circle cx="12" cy="12" r="2.5" /></>,
  eyeOff: <><path d="M3 3l18 18M10.6 6.1c.5-.1.9-.1 1.4-.1 6 0 10 6 10 6a17 17 0 0 1-3.1 3.4M6.7 7.6A17.4 17.4 0 0 0 2 12s4 6 10 6c1.6 0 3-.4 4.3-1" /></>,
  phone: <path d="M8.2 3.8 6.1 2.9a1.7 1.7 0 0 0-1.8.4L3 4.7c-1.4 1.4.4 6.4 5 11s9.6 6.4 11 5l1.5-1.3c.4-.4.5-1.2.3-1.7l-.9-2.2a1.4 1.4 0 0 0-1.5-.8l-3.5.6a15.4 15.4 0 0 1-6.1-6.1l.5-3.4c.1-.6-.3-1.7-1.1-2Z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  login: <path d="M12 4h6a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6m-2-12 4 4-4 4m4-4H3" />,
  store: <><path d="M4 10v10h16V10M3 9l2-5h14l2 5M3 9v1a2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0V9H3Zm7 11v-5h4v5" /></>,
  signup: <><circle cx="9" cy="7" r="4" /><path d="M2 21v-2a6 6 0 0 1 6-6h2a5 5 0 0 1 3 1m5 0v8m-4-4h8" /></>,
  tag: <><path d="M3 3h7l11 11a1 1 0 0 1 0 1.5l-5.5 5.5a1 1 0 0 1-1.5 0L3 10V3Z" /><circle cx="7.5" cy="7.5" r="1" /></>,
  layers: <path d="m12 3 10 6-10 6L2 9l10-6Zm-10 11 10 6 10-6M5 18l7 4 7-4" />,
  truck: <><path d="M1 4h13v13H1V4Zm13 5h4l4 4v4h-8" /><circle cx="6" cy="18" r="2.5" /><circle cx="18" cy="18" r="2.5" /></>,
  bolt: <path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z" />,
  gift: <><path d="M3 10h18v4H3v-4Zm2 4h14v7H5v-7Zm7-4v11m0-11H8a2.5 2.5 0 1 1 2.5-2.5L12 10Zm0 0h4a2.5 2.5 0 1 0-2.5-2.5L12 10Z" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
}

export function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {iconPaths[name]}
    </svg>
  )
}

export function Field({ name, label, icon, type = 'text', error, hint, ...inputProps }) {
  const uid = useId()
  const password = type === 'password'
  const [visible, setVisible] = useState(false)
  const descriptions = [hint && uid + '-hint', error && uid + '-error'].filter(Boolean).join(' ')

  return (
    <div className="auth-field" data-invalid={Boolean(error)}>
      <label className="auth-sr-only" htmlFor={uid}>{label}</label>
      <div className={password ? 'auth-input-frame auth-password-frame' : 'auth-input-frame'}>
        <span className="auth-field-icon"><Icon name={icon} /></span>
        <input
          {...inputProps}
          id={uid}
          name={name}
          type={visible ? 'text' : type}
          placeholder={label}
          aria-invalid={error ? true : undefined}
          aria-describedby={descriptions || undefined}
        />
        {password && (
          <button type="button" className={visible ? 'auth-eye is-revealed' : 'auth-eye'}
            aria-label={visible ? 'مخفی کردن ' + label : 'نمایش ' + label}
            disabled={inputProps.disabled}
            onMouseDown={event => event.preventDefault()}
            onClick={() => setVisible(value => !value)}>
            <Icon name="eye" />
            <span className={visible ? 'auth-eye-slash is-visible' : 'auth-eye-slash'}>
              <Icon name="eyeOff" />
            </span>
          </button>
        )}
      </div>
      {hint && <p className="auth-field-hint" id={uid + '-hint'}>{hint}</p>}
      {error && <p className="auth-error" id={uid + '-error'}>{error}</p>}
    </div>
  )
}

export function Checkbox({ name, children, error, ...inputProps }) {
  const id = useId()
  return (
    <div className="auth-check-wrap">
      <label className="auth-check">
        <input {...inputProps} type="checkbox" name={name} value="yes"
          aria-invalid={error ? true : undefined} aria-describedby={error ? id : undefined} />
        <span className="auth-check-box"><Icon name="check" /></span>
        <span>{children}</span>
      </label>
      {error && <p className="auth-error" id={id}>{error}</p>}
    </div>
  )
}

export function FormHeading({ title, heading, children }) {
  return (
    <div className="auth-heading">
  <h1
    id="auth-title"
    tabIndex="-1"
    ref={heading}
    style={{ fontFamily: "Vazirmatn, sans-serif",fontWeight:"600"}}
  >
    {title}
  </h1>

  <p style={{ fontFamily: "Vazirmatn, sans-serif" }}>
    {children}
  </p>
</div>
  )
}

export function SubmitButton({ children, icon, busy }) {
  return (
    <button className="auth-button auth-primary" type="submit" disabled={busy}>
      {busy ? <span className="auth-spinner" aria-hidden="true" /> : <Icon name={icon} />}
      <span>{busy ? 'در حال بررسی…' : children}</span>
    </button>
  )
}

export function FormSwitch({ prompt, label, to, navigate, icon }) {
  return (
    <div className="auth-switch">
      {prompt && <p>{prompt}</p>}
      <a className="auth-button auth-secondary" href={to} onClick={navigate}>
        <Icon name={icon} /><span>{label}</span>
      </a>
    </div>
  )
}

export function FormFeedback({ notice, hasErrors }) {
  return (
    <div className="auth-feedback">
      <div className="auth-sr-only" role="alert">
        {hasErrors ? 'لطفاً موارد مشخص‌شده در فرم را بررسی کنید.' : ''}
      </div>
      <div role="status">{notice && <p>{notice}</p>}</div>
    </div>
  )
}

export function usePreviewForm(validate, message) {
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const timeout = useRef()

  useEffect(() => () => window.clearTimeout(timeout.current), [])

  function clearError(name) {
    if (errors[name]) {
      setErrors(previous => {
        const updated = { ...previous }
        delete updated[name]
        return updated
      })
    }
  }

  function onChange(event) {
    clearError(event.target.name)
    if (notice) setNotice('')
  }

  function onSubmit(event) {
    event.preventDefault()
    if (busy) return

    const form = event.currentTarget
    const problems = validate(new FormData(form))
    setErrors(problems)
    setNotice('')
    const firstInvalid = Object.keys(problems)[0]

    if (firstInvalid) {
      const input = form.elements.namedItem(firstInvalid)
      if (input?.disabled && firstInvalid === 'verificationCode') {
        form.querySelector('.auth-code-request')?.focus()
      } else {
        input?.focus()
      }
      return
    }

    setBusy(true)
    timeout.current = window.setTimeout(() => {
      setNotice(message)
      setBusy(false)
    }, 420)
  }

  return { errors, busy, notice, clearError, onChange, onSubmit }
}
