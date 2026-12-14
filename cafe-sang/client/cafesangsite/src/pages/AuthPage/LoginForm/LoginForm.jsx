
import { useState } from 'react'
import {
  Checkbox,
  Field,
  FormFeedback,
  FormHeading,
  FormSwitch,
  SubmitButton,
  usePreviewForm
} from '../AuthFields/AuthFields.jsx'

import { validateLogin } from '../AuthValidation/authValidation.js'

import '../AuthPage.css'
import { useNavigate } from 'react-router-dom'

export default function LoginForm({ title, heading }) {

  const navigate = useNavigate()

  const [message, setMessage] = useState('')

  const {
    errors,
    busy,
    notice
  } = usePreviewForm(
    validateLogin,
    'اتصال به سامانهٔ ورود هنوز برقرار نشده است.'
  )

  async function handleLogin(event) {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)

    const values = Object.fromEntries(formData.entries())

    const problems = validateLogin(formData)

    console.log('VALIDATION:', problems)

    if (Object.keys(problems).length > 0) {
      return
    }

    const payload = {
      identifier: values.identifier,
      password: values.password
    }

    //local
    {/* 'http://localhost:5500/api/login' */}

    try {
      const response = await fetch(
        'https://cafesanglog-yse7.vercel.app/api/login',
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
        setMessage(data.message || 'خطا در ورود به حساب کاربری')
        return
      }

      setMessage(data.message || 'ورود موفقیت‌آمیز بود.')

      if (data.tokens?.accessToken) {
        localStorage.setItem(
          'accessToken',
          data.tokens.accessToken
        )
      }

      if (data.name) {
        localStorage.setItem('name', data.name)
      }

      navigate('/')

    } catch (error) {

      console.error('LOGIN ERROR:', error)

      setMessage('ارتباط با سرور برقرار نشد.')

    }
  }

  return (
    <div className="cm-login-page">

      <FormHeading title={title} heading={heading}>
        به حساب کاربری خود وارد شوید و به امکانات کافه معدن دسترسی داشته باشید.
      </FormHeading>

      <form
        className="cm-login-form"
        method="post"
        onSubmit={handleLogin}
      >

        <div className="cm-login-fields">

          <Field
            name="identifier"
            label="نام کاربری یا ایمیل"
            icon="user"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            dir="auto"
            required
            disabled={busy}
            error={errors.identifier}
          />

          <Field
            name="password"
            label="رمز عبور"
            icon="lock"
            type="password"
            autoComplete="current-password"
            dir="ltr"
            required
            disabled={busy}
            error={errors.password}
          />

        </div>

        <div className="cm-login-options">

          <Checkbox
            name="remember"
            disabled={busy}
          >
            مرا به خاطر بسپار
          </Checkbox>

          <a
            className="cm-login-text-link"
            href="/forgot-password"
            onClick={(event) => {
              event.preventDefault()
              navigate('/forgot-password')
            }}
          >
            فراموشی رمز عبور؟
          </a>

        </div>

        <SubmitButton icon="login" busy={busy}>
          ورود به حساب
        </SubmitButton>

        <FormFeedback
          notice={notice}
          hasErrors={Object.keys(errors).length > 0}
        />

      </form>

      <FormSwitch
        prompt="حساب کاربری ندارید؟"
        label="ثبت‌نام در کافه معدن"
        to="/register"
        navigate={navigate}
        icon="signup"
      />

      <p
        className="cm-login-message"
        role="status"
      >
        {message}
      </p>

    </div>
  )
}
