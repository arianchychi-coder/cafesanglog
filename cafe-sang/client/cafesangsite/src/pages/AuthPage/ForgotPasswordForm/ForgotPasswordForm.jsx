
import { useEffect, useState } from 'react'

import {
  Field,
  FormFeedback,
  FormHeading,
  FormSwitch,
  SubmitButton,
  usePreviewForm
} from '../AuthFields/AuthFields.jsx'

import MobileVerification, {
  useMobileVerification
} from '../MobileVerification/MobileVerification.jsx'


// اعتبارسنجی رمز جدید
function validateNewPassword(form) {
  const password = String(form.get('password') ?? '')
  const confirmation = String(form.get('confirmation') ?? '')

  const errors = {}

  if (password.length < 8 || !password.trim()) {
    errors.password = 'رمز جدید باید دست‌کم ۸ کاراکتر باشد.'
  }

  if (!confirmation || confirmation !== password) {
    errors.confirmation = 'تکرار رمز جدید باید با رمز جدید یکسان باشد.'
  }

  return errors
}


// فرم تعیین رمز جدید
function NewPasswordForm({ heading, navigate,phone }) {
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const {
    errors,
    busy,
    notice,
    onChange
  } = usePreviewForm(
    validateNewPassword,
    'پس از اتصال به سامانه، رمز جدید شما ثبت می‌شود.'
  )

  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [heading])


  // ارسال رمز جدید به سرور
  async function onSubmit(event) {
    event.preventDefault()

    if (submitting) return

    setMessage('')

    const form = event.currentTarget
    const formData = new FormData(form)

    const values = Object.fromEntries(formData.entries())

    const problems = validateNewPassword(formData)

    if (Object.keys(problems).length > 0) {
      return
    }

    const payload = {
      phone,
      password: values.password,
      confirmPassword: values.confirmation
    }

    setSubmitting(true)

//local
    {/* 'http://localhost:5500/api/editpassword' */}

    try {
      const response = await fetch(
        'https://cafesanglog-yse7.vercel.app/api/editpassword',
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        }
      )

      const data = await response.json()

      if (!response.ok) {
        setMessage(data.message || 'خطا در تغییر رمز عبور')
        return
      }

      setMessage(
        data.message || 'رمز عبور با موفقیت تغییر کرد.'
      )

    } catch (error) {
      setMessage('ارتباط با سرور برقرار نشد.')

    } finally {
      setSubmitting(false)
    }
  }


  return (
    <div className="auth-recovery">

      <FormHeading title="تعیین رمز جدید" heading={heading}>
        رمز جدید را وارد کنید و برای تأیید، آن را دوباره بنویسید.
      </FormHeading>

      <form
        className="auth-form"
        method="post"
        onChange={onChange}
        onSubmit={onSubmit}
      >

        <div className="auth-fields">

          <Field
            name="password"
            label="رمز جدید"
            icon="lock"
            type="password"
            dir="ltr"
            autoComplete="new-password"
            hint="حداقل ۸ کاراکتر"
            required
            disabled={busy || submitting}
            error={errors.password}
          />

          <Field
            name="confirmation"
            label="تکرار رمز جدید"
            icon="lock"
            type="password"
            dir="ltr"
            autoComplete="new-password"
            required
            disabled={busy || submitting}
            error={errors.confirmation}
          />

        </div>

        <SubmitButton
          icon="check"
          busy={busy || submitting}
        >
          ثبت رمز جدید
        </SubmitButton>

        <FormFeedback
          notice={notice}
          hasErrors={Object.keys(errors).length > 0}
        />

        <p role="status" aria-live="polite">
          {message}
        </p>

      </form>

      <FormSwitch
        label="بازگشت به ورود"
        to="/login"
        navigate={navigate}
        icon="login"
      />

    </div>
  )
}



// فرم اصلی بازیابی رمز عبور
export default function ForgotPasswordForm({
  title,
  heading,
  navigate
}) {

  const verification = useMobileVerification()


  // بعد از تأیید شماره موبایل، فرم رمز جدید نمایش داده می‌شود.
  if (verification.verified) {
    return (
      <NewPasswordForm
        heading={heading}
        navigate={navigate}
        phone={verification.mobile}
      />
    )
  }


  return (
    <div className="auth-recovery">

      <FormHeading title={title} heading={heading}>
        شماره موبایلی را که با آن ثبت‌نام کرده‌اید وارد کنید.
      </FormHeading>

      <form
        className="auth-form"
        method="post"
        noValidate
        onSubmit={event => event.preventDefault()}
      >

        <MobileVerification
          verification={verification}
        />

      </form>

      <FormSwitch
        label="بازگشت به ورود"
        to="/login"
        navigate={navigate}
        icon="login"
      />

    </div>
  )
}
