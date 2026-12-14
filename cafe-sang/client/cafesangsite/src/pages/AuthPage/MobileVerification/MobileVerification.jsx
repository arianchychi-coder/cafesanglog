import { useId, useRef, useState } from 'react'
import { Field, Icon } from '../AuthFields/AuthFields.jsx'
import { isValidMobile, limitDigits, mobileFormatError } from '../AuthValidation/authValidation.js'

const demoCode = '1111'

export function useMobileVerification() {
  const [mobile, setMobile] = useState('')
  const [mobileError, setMobileError] = useState('')
  const [code, setCode] = useState('')
  const [requested, setRequested] = useState(false)
  const [requestNumber, setRequestNumber] = useState(0)
  const validMobile = isValidMobile(mobile)
  const verified = requested && code === demoCode

  function changeMobile(event) {
    const next = limitDigits(event.target.value, 11)
    if (mobile === next) return

    setMobile(next)
    setMobileError(next.length === 11 && !isValidMobile(next) ? mobileFormatError : '')
    setRequested(false)
    setCode('')
    setRequestNumber(0)
  }

  function changeCode(event) {
    setCode(limitDigits(event.target.value, 4))
  }

  function requestCode() {
    if (!validMobile) {
      setMobileError(mobileFormatError)
      return false
    }

    setRequested(true)
    setCode('')
    setRequestNumber(previous => previous + 1)
    return true
  }

  return { mobile, mobileError, validMobile, code, requested, verified, requestNumber, changeMobile, changeCode, requestCode }
}

export default function MobileVerification({ verification, disabled, mobileError, codeError, onCodeRequested }) {
  const codeId = useId()
  const group = useRef(null)
  const codeInput = useRef(null)
  const { mobile, validMobile, code, requested, verified, requestNumber } = verification
  const wrongCode = requested && code.length === 4 && !verified
  const error = wrongCode ? 'کد چهاررقمی درست نیست. دوباره وارد کنید.' : codeError

  function send() {
    if (verification.requestCode()) {
      onCodeRequested?.()
      // The input becomes editable on the next render.
      window.requestAnimationFrame(() => codeInput.current?.focus())
    } else {
      group.current?.querySelector('input[name="mobile"]')?.focus()
    }
  }

  function onMobileKeyDown(event) {
    if (event.key !== 'Enter') return
    event.preventDefault()
    if (requested) codeInput.current?.focus()
    else send()
  }

  let message = 'کد پس از وارد کردن یک شمارهٔ معتبر فعال می‌شود.'
  if (requested) {
    message = requestNumber > 1 ? 'کد آزمایشی دوباره آماده شد. ۱۱۱۱ را وارد کنید.' : 'کد آزمایشی ۱۱۱۱ است.'
  }
  if (verified) message = 'کد آزمایشی تأیید شد.'

  return (
    <div className="auth-mobile-verification" ref={group}>
      <Field
        name="mobile" label="شماره موبایل" icon="phone" type="tel" inputMode="numeric"
        dir="ltr" autoComplete="tel-national" value={mobile} required disabled={disabled}
        onChange={verification.changeMobile} onKeyDown={onMobileKeyDown}
        error={verification.mobileError || mobileError}
      />
      <div className="auth-code-panel" data-verified={verified}>
        <div className="auth-code-header">
          {validMobile ? <label htmlFor={codeId}>کد تأیید چهاررقمی</label> : <span style={{ fontFamily: "Vazirmatn, sans-serif",fontWeight:"600"}}>تأیید شماره موبایل</span>}
          {verified ? (
            <span className="auth-code-badge"><Icon name="check" /> تأیید شد</span>
          ) : (
            <button type="button" className="auth-code-request" onClick={send} disabled={disabled}>
              {requested ? 'ارسال دوباره' : 'ارسال کد'}
            </button>
          )}
        </div>
        {validMobile && (
          <input
            id={codeId} ref={codeInput} className="auth-code-input" name="verificationCode"
            type="text" inputMode="numeric" dir="ltr" autoComplete="one-time-code" spellCheck={false}
            value={code} disabled={!requested || disabled} placeholder="••••"
            onChange={verification.changeCode} aria-invalid={error ? true : undefined}
            aria-describedby={codeId + '-status' + (error ? ' ' + codeId + '-error' : '')}
          />
        )}
        <p className="auth-code-message" id={codeId + '-status'} role="status">{message}</p>
        {validMobile && error && <p className="auth-code-error" id={codeId + '-error'} role="alert">{error}</p>}
      </div>
    </div>
  )
}
