import { useState } from 'react'
import { Checkbox, Field, FormFeedback, FormHeading, FormSwitch, Icon, SubmitButton, usePreviewForm } from '../AuthFields/AuthFields.jsx'
import { validateRegister } from '../AuthValidation/authValidation.js'
import MobileVerification, { useMobileVerification } from '../MobileVerification/MobileVerification.jsx'
import "../AuthPage.css"
import { useNavigate } from 'react-router-dom'

export default function RegisterForm({ title, heading, navigate:customNavigate }) {
  const verification = useMobileVerification()
  const [detailsReady, setDetailsReady] = useState(false)
  const { errors, busy, notice, clearError, onChange, onSubmit } = usePreviewForm(
    validateRegistration, 'اتصال به سامانهٔ ثبت‌نام هنوز برقرار نشده است.',
  )

  const navigate = useNavigate()

  function validateRegistration(form) {
  console.log("VALIDATE FILE IS RUNNING")

  const data = Object.fromEntries(form.entries())

  console.log("FORM DATA:", data)

  const problems = validateRegister(form)

  console.log("VALIDATE RESULT:", problems)

  return problems
}
  function updateReadiness(form) {
    const problems = validateRegister(new FormData(form))
    setDetailsReady(Object.keys(problems).every(name => name === 'phone'))
  }

  function handleChange(event) {
    onChange(event)
    if (event.target.name === 'phone') clearError('verificationCode')
    updateReadiness(event.currentTarget)
  }


  const [message,setMessage] = useState("")

 async function handleSubmit(event) {
  event.preventDefault()

  const form = event.currentTarget
  const formData = new FormData(form)

  const values = Object.fromEntries(formData.entries())

  const problems = validateRegistration(formData)

  console.log("VALIDATION:", problems)

  if (Object.keys(problems).length > 0) {
    return
  }

  const payload = {
    name: values.name,
    phone: values.mobile,
    email: values.email,
    password: values.password,
    confirmPassword: values.confirmPassword
  }

  try {
    const response = await fetch('http://localhost:5500/api/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    })

    const data = await response.json()

    if (!response.ok) {
      setMessage(data.message || "Err")

    }
    else{
      setMessage(data.message)
      localStorage.setItem("accessToken",data.tokens.accessToken)
    }
  } catch (error) {
    setMessage(data.message || "Err")
  }
}

  return (
    <div className="auth-register">
      <FormHeading title={title} heading={heading}>
        با ثبت‌نام در کافه معدن، از خدمات و امکانات مجموعه بهره‌مند شوید.
      </FormHeading>
      <form className="auth-form" method="post" onSubmit={handleSubmit} onChange={handleChange}>
        <div className="auth-fields">
          <Field name="name" label="نام و نام خانوادگی" icon="user" autoComplete="name" dir="auto"
            required disabled={busy} error={errors.name} />
          <MobileVerification name="phone" verification={verification} disabled={busy}
            mobileError={errors.phone} codeError={errors.verificationCode}
            onCodeRequested={() => clearError('verificationCode')} />
          <Field name="email" label="ایمیل (اختیاری)" icon="mail" type="email" autoComplete="email" dir="ltr"
            disabled={busy} error={errors.email} />
          <Field name="password" label="رمز عبور" icon="lock" type="password" autoComplete="new-password" dir="ltr"
            hint="حداقل ۸ کاراکتر" required disabled={busy} error={errors.password} />
          <Field name="confirmPassword" label="تکرار رمز عبور" icon="lock" type="password" autoComplete="new-password"
            dir="ltr" required disabled={busy} error={errors.confirmPassword } />
        </div>

        <div className="auth-options">
          <Checkbox name="terms" required disabled={busy} error={errors.terms}>
            با <strong>قوانین و شرایط استفاده</strong> از سایت موافق هستم.
          </Checkbox>
        </div>

        <SubmitButton icon="signup" busy={busy}>ثبت‌نام</SubmitButton>
        <FormFeedback notice={notice} hasErrors={Object.keys(errors).length > 0} />
      </form>
      {detailsReady && verification.verified && (
        <a className="auth-seller-entry" href="/coming-soon" onClick={navigate}>
          <span className="auth-seller-emblem"><Icon name="store" /></span>
          <span className="auth-seller-copy">
            <strong>می‌خواهید فروشنده شوید؟</strong>
            <span>ورود به مسیر همکاری با کافه معدن</span>
          </span>
          <span className="auth-seller-arrow"><Icon name="arrow" /></span>
        </a>
      )}
      <FormSwitch prompt="قبلاً ثبت‌نام کرده‌اید؟" label="ورود به حساب کاربری"
        to="/login" navigate={navigate} icon="login" />


        <p role='status'>{message}</p>
    </div>
  )
}
