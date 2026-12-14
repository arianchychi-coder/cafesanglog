import { useEffect, useRef, useState } from 'react'
import AuthLayout from './AuthLayout/AuthLayout.jsx'
import { FormHeading, FormSwitch } from './AuthFields/AuthFields.jsx'
import LoginForm from './LoginForm/LoginForm.jsx'
import RegisterForm from './RegisterForm/RegisterForm.jsx'
import ForgotPasswordForm from './ForgotPasswordForm/ForgotPasswordForm.jsx'
import "./AuthPage.css"

function ReservedRoute({ title, heading, navigate }) {
  return (
    <div className="auth-recovery">
      <FormHeading title={title} heading={heading}>بخش فروشندگان در حال آماده‌سازی است.</FormHeading>
      <FormSwitch label="بازگشت به ثبت‌نام" to="/register" navigate={navigate} icon="arrow" />
    </div>
  )
}

const routes = {
  '/login': { title: 'ورود به حساب کاربری', Form: LoginForm, visual: 'showroom' },
  '/register': { title: 'ایجاد حساب کاربری', Form: RegisterForm, visual: 'quarry' },
  '/forgot-password': { title: 'بازیابی رمز عبور', Form: ForgotPasswordForm, visual: 'showroom' },
  '/seller': { title: 'فروشندگی در کافه معدن', Form: ReservedRoute, visual: 'quarry' },
}

function currentRoute() {
  const path = window.location.pathname.replace(/\/+$/, '')
  return Object.hasOwn(routes, path) ? path : '/login'
}

function AuthPage() {

     const [path, setPath] = useState(currentRoute)
  const [leaving, setLeaving] = useState(false)
  const timer = useRef()
  const heading = useRef(null)
  const focusHeading = useRef(false)
  const { title, Form, visual } = routes[path]

  useEffect(() => {
    function onPopState() {
      window.clearTimeout(timer.current)
      focusHeading.current = true
      setLeaving(false)
      setPath(currentRoute())
    }
    window.addEventListener('popstate', onPopState)
    return () => {
      window.removeEventListener('popstate', onPopState)
      window.clearTimeout(timer.current)
    }
  }, [])

  useEffect(() => {
    document.title = title + ' | کافه معدن'
    if (focusHeading.current) {
      focusHeading.current = false
      heading.current?.focus({ preventScroll: true })
      window.scrollTo(0, 0)
    }
  }, [path, title])

  function navigate(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey) return

    const nextPath = event.currentTarget.getAttribute('href')
    event.preventDefault()
    if (nextPath === path || leaving) return

    function commit() {
      window.history.pushState(null, '', nextPath)
      focusHeading.current = true
      setPath(nextPath)
      setLeaving(false)
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      commit()
    } else {
      setLeaving(true)
      timer.current = window.setTimeout(commit, 135)
    }
  }
  return (
   <AuthLayout visual={visual}>
      <section
        key={path}
        className={'auth-content' + (leaving ? ' is-leaving' : '')}
        aria-labelledby="auth-title" dir='rtl'
      >
        <Form title={title} heading={heading} navigate={navigate} />
      </section>
    </AuthLayout>
  )
}

export default AuthPage