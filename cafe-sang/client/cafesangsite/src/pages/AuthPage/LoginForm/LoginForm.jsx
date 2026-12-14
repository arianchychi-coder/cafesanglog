import { Checkbox, Field, FormFeedback, FormHeading, FormSwitch, SubmitButton, usePreviewForm } from '../AuthFields/AuthFields.jsx'
import { validateLogin } from '../AuthValidation/authValidation.js'
import "../AuthPage.css"
import { useState } from 'react'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function LoginForm({ title, heading, navigate:customNavigate  }) {
  const { errors, busy, notice, onChange, onSubmit } = usePreviewForm(
    validateLogin, 'اتصال به سامانهٔ ورود هنوز برقرار نشده است.',
  )

  const navigate = useNavigate()

  const [message,setMessage] = useState("")
  
   async function handleLogin(event) {
    event.preventDefault()
  
    const form = event.currentTarget
    const formData = new FormData(form)
  
    const values = Object.fromEntries(formData.entries())
  
    const problems = validateLogin(formData)
  
    console.log("VALIDATION:", problems)
  
    if (Object.keys(problems).length > 0) {
      return
    }
  
    const payload = {
      identifier: values.identifier,
      password: values.password,
    }
  
    try {
      const response = await fetch('http://localhost:5500/api/login', {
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
        localStorage.setItem("name",data.name)
        navigate("/")
      }
    } catch (error) {
      setMessage(data.message || "Err")
    }
  }

  return (
    <div className="auth-login">
      <FormHeading title={title} heading={heading}>
        به حساب کاربری خود وارد شوید و به امکانات کافه معدن دسترسی داشته باشید.
      </FormHeading>
      <form className="auth-form" method="post" onSubmit={handleLogin}>
        <div className="auth-fields">
          <Field name="identifier" label="نام کاربری یا ایمیل" icon="user" autoComplete="username"
            autoCapitalize="none" spellCheck={false} dir="auto" required disabled={busy} error={errors.identifier} />
          <Field name="password" label="رمز عبور" icon="lock" type="password" autoComplete="current-password"
            dir="ltr" required disabled={busy} error={errors.password} />
        </div>

        <div className="auth-options">
          <Checkbox name="remember" disabled={busy}>مرا به خاطر بسپار</Checkbox>
          <a className="auth-text-link" href="/forgot-password" onClick={customNavigate}>فراموشی رمز عبور؟</a>
        </div>

        <SubmitButton icon="login" busy={busy}>ورود به حساب</SubmitButton>
        <FormFeedback notice={notice} hasErrors={Object.keys(errors).length > 0} />
      </form>
      <FormSwitch prompt="حساب کاربری ندارید؟" label="ثبت‌نام در کافه معدن"
        to="/register" icon="signup" />

        <p role='status'>{message}</p>
    </div>
  )
}
