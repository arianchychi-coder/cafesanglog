
import { useState } from 'react'
import {
  Checkbox,
  Field,
  FormFeedback,
  FormHeading,
  FormSwitch,
  Icon,
  SubmitButton,
  usePreviewForm
} from '../AuthFields/AuthFields.jsx'

import { validateRegister } from '../AuthValidation/authValidation.js'
import MobileVerification, {
  useMobileVerification
} from '../MobileVerification/MobileVerification.jsx'

import '../AuthPage.css'
import { useNavigate } from 'react-router-dom'

export default function RegisterForm({ title, heading }) {

  const verification = useMobileVerification()
  const navigate = useNavigate()

  const [detailsReady, setDetailsReady] = useState(false)
  const [message, setMessage] = useState('')

  function validateRegistration(form) {
    const problems = validateRegister(form)
    return problems
  }

  const {
    errors,
    busy,
    notice,
    clearError,
    onChange
  } = usePreviewForm(
    validateRegistration,
    'اتصال به سامانهٔ ثبت‌نام هنوز برقرار نشده است.'
  )

  function updateReadiness(form) {
    const problems = validateRegister(new FormData(form))

    setDetailsReady(
      Object.keys(problems).every(name => name === 'phone')
    )
  }

  function handleChange(event) {
    onChange(event)

    if (event.target.name === 'phone') {
      clearError('verificationCode')
    }

    updateReadiness(event.currentTarget)
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)

    const values = Object.fromEntries(formData.entries())

    const problems = validateRegistration(formData)

    console.log('VALIDATION:', problems)

    if (Object.keys(problems).length > 0) {
      return
    }

    const payload = {
  name: values.name,
  phone: values.phone || values.mobile,
  email: values.email,
  password: values.password,
  confirmPassword: values.confirmPassword
}

//Local
    {/* 'http://localhost:5500/api/register' */}
    try {
      const response = await fetch(
        'https://cafesanglog-yse7.vercel.app/api/register',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        }
      )

      const data = await response.json()

      if (!response.ok) {
        setMessage(data.message || 'خطا در ثبت‌نام')
        return
      }

      setMessage(data.message || 'ثبت‌نام با موفقیت انجام شد.')

      if (data.tokens?.accessToken) {
        localStorage.setItem(
          'accessToken',
          data.tokens.accessToken
        )
      }

    } catch (error) {
      console.error('REGISTER ERROR:', error)
      setMessage('ارتباط با سرور برقرار نشد.')
    }
  }

  return (
    <div className="cm-register-page">

      <FormHeading title={title} heading={heading}>
        با ثبت‌نام در کافه معدن، از خدمات و امکانات مجموعه بهره‌مند شوید.
      </FormHeading>

      <form
        className="cm-register-form"
        method="post"
        onSubmit={handleSubmit}
        onChange={handleChange}
      >

        <div className="cm-register-fields">

          <Field
            name="name"
            label="نام و نام خانوادگی"
            icon="user"
            autoComplete="name"
            dir="auto"
            required
            disabled={busy}
            error={errors.name}
          />

          <MobileVerification
            name="phone"
            verification={verification}
            disabled={busy}
            mobileError={errors.phone}
            codeError={errors.verificationCode}
            onCodeRequested={() => clearError('verificationCode')}
          />

          <Field
            name="email"
            label="ایمیل (اختیاری)"
            icon="mail"
            type="email"
            autoComplete="email"
            dir="ltr"
            disabled={busy}
            error={errors.email}
          />

          <Field
            name="password"
            label="رمز عبور"
            icon="lock"
            type="password"
            autoComplete="new-password"
            dir="ltr"
            hint="حداقل ۸ کاراکتر"
            required
            disabled={busy}
            error={errors.password}
          />

          <Field
            name="confirmPassword"
            label="تکرار رمز عبور"
            icon="lock"
            type="password"
            autoComplete="new-password"
            dir="ltr"
            required
            disabled={busy}
            error={errors.confirmPassword}
          />

        </div>

        <div className="cm-register-options">

          <Checkbox
            name="terms"
            required
            disabled={busy}
            error={errors.terms}
          >
            با <strong>قوانین و شرایط استفاده</strong> از سایت موافق هستم.
          </Checkbox>

        </div>

        <SubmitButton icon="signup" busy={busy}>
          ثبت‌نام
        </SubmitButton>

        <FormFeedback
          notice={notice}
          hasErrors={Object.keys(errors).length > 0}
        />

      </form>

      {detailsReady && verification.verified && (

        <a
          className="cm-register-seller-entry"
          href="/coming-soon"
          onClick={(event) => {
            event.preventDefault()
            navigate('/coming-soon')
          }}
        >

          <span className="cm-register-seller-emblem">
            <Icon name="store" />
          </span>

          <span className="cm-register-seller-copy">

            <strong>می‌خواهید فروشنده شوید؟</strong>

            <span>
              ورود به مسیر همکاری با کافه معدن
            </span>

          </span>

          <span className="cm-register-seller-arrow">
            <Icon name="arrow" />
          </span>

        </a>

      )}

      <FormSwitch
        prompt="قبلاً ثبت‌نام کرده‌اید؟"
        label="ورود به حساب کاربری"
        to="/login"
        navigate={navigate}
        icon="login"
      />

      <p
        className="cm-register-message"
        role="status"
      >
        {message}
      </p>

    </div>
  )
}
