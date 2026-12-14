import { useEffect, useId, useRef, useState } from 'react'
import { Icon as AuthIcon } from '../../pages/AuthPage/AuthFields/AuthFields'

const icons = {
  dashboard: <><rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="5" rx="1.5"/><rect x="13" y="10" width="8" height="11" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/></>,

package: <path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 0v10m9-5-9 5-9-5m9 5v10"/>,

'map-pin': <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,

user: <><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></>,
  eye: (
  <>
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
    <circle cx="12" cy="12" r="3" />
  </>
),

eyeOff: (
  <>
    <path d="m3 3 18 18" />
    <path d="M10.6 5.2A10.8 10.8 0 0 1 12 5c6.5 0 10 7 10 7a16 16 0 0 1-3 3.8M6.2 6.2C3.5 8 2 12 2 12s3.5 7 10 7c1.5 0 2.8-.4 4-1" />
    <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
  </>
),
  grid: <><rect x="3" y="3" width="7" height="7" rx="1.3"/><rect x="14" y="3" width="7" height="7" rx="1.3"/><rect x="3" y="14" width="7" height="7" rx="1.3"/><rect x="14" y="14" width="7" height="7" rx="1.3"/></>,
  box: <path d="M3 7 12 2l9 5v10l-9 5-9-5V7Zm0 0 9 5 9-5m-9 5v10M7.5 4.5l9 5"/>,
  heart: <path d="M20.8 8.4c0 4.4-5.7 7.7-8.8 11-3.1-3.3-8.8-6.6-8.8-11a4.7 4.7 0 0 1 8.8-2.2 4.7 4.7 0 0 1 8.8 2.2Z"/>,
  pin: <><path d="M20 10a8 8 0 1 0-16 0c0 5 8 11 8 11s8-6 8-11Z"/><circle cx="12" cy="10" r="2.7"/></>,
  left: <path d="M20 12H4m6-6-6 6 6 6"/>,
  up: <path d="M6 18 18 6M7 6h11v11"/>,
  chevron: <path d="m15 18-6-6 6-6"/>,
  menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  search: <><circle cx="10.7" cy="10.7" r="6.4"/><path d="m16 16 4 4"/></>,
  plus: <path d="M12 5v14M5 12h14"/>,
  edit: <path d="m4 16-1 5 5-1L20 8l-4-4L4 16Zm10-10 4 4"/>,
  trash: <path d="M4 6h16m-14 0 1 15h10l1-15M9 6V3h6v3m-5 4v7m4-7v7"/>,
  upload: <path d="M12 16V4m-5 5 5-5 5 5M4 16v4h16v-4"/>,
  file: <path d="M6 2h8l4 4v16H6V2Zm8 0v5h4M9 12h6m-6 4h6"/>,
  info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8v.2"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  card: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/></>,
  logout: <path d="M13 4H5v16h8m-3-8h11m-4-4 4 4-4 4"/>,
  filter: <path d="M3 5h18M6 12h12m-8 7h4"/>,
}

export function Icon({ name, className }) {
  if (!icons[name]) {
    console.warn(`Icon "${name}" is not defined`)
    return <AuthIcon name={name} className={className} />
  }

  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {icons[name]}
    </svg>
  )
}

export function Action({ children, href, navigate, icon, variant = 'primary', iconAfter = false, className = '', type = 'button', ...props }) {
  const iconNode = icon && <Icon name={icon} />
  const content = <>{!iconAfter && iconNode}{children && <span>{children}</span>}{iconAfter && iconNode}</>
  const classes = 'cm-action cm-' + variant + (className ? ' ' + className : '')
  if (href) return <a className={classes} href={href} onClick={navigate} {...props}>{content}</a>
  return <button className={classes} type={type} {...props}>{content}</button>
}

export function Badge({ children, tone = 'neutral' }) {
  return <span className={'cm-badge cm-badge-' + tone}><span aria-hidden="true" />{children}</span>
}

export function PageTitle({ title, children, action, eyebrow }) {
  return (
    <header className="cm-page-title">
      <div>{eyebrow && <span className="cm-eyebrow">{eyebrow}</span>}<h1 tabIndex="-1">{title}</h1>{children && <p>{children}</p>}</div>
      {action}
    </header>
  )
}

export function SectionTitle({ title, children, action }) {
  return <header className="cm-section-title"><div><h2>{title}</h2>{children && <p>{children}</p>}</div>{action}</header>
}

export function StateView({ icon = 'box', title, children, action }) {
  return <div className="cm-state cm-panel"><span className="cm-state-icon"><Icon name={icon} /></span><h2>{title}</h2>{children && <p>{children}</p>}{action}</div>
}

export function Skeleton() {
  return <div className="cm-skeleton" role="status" aria-label="در حال بارگذاری"><span /><span /><div><span /><span /><span /></div><span /></div>
}

export function Dialog({ title, onDismiss, children, drawer = false }) {
  const ref = useRef(null)
  const timer = useRef(null)
  const [closing, setClosing] = useState(false)
  const titleId = useId()
  useEffect(() => {
    const dialog = ref.current
    const opener = document.activeElement
    dialog.showModal()
    return () => {
      window.clearTimeout(timer.current)
      dialog.close()
      if (opener?.isConnected) opener.focus({ preventScroll: true })
    }
  }, [])

  function dismiss() {
    if (closing) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onDismiss()
      return
    }
    setClosing(true)
    timer.current = window.setTimeout(onDismiss, 155)
  }

  return (
    <dialog data-closing={closing} ref={ref} className={drawer ? 'cm-dialog cm-drawer' : 'cm-dialog'} aria-labelledby={titleId}
      onCancel={event => { event.preventDefault(); dismiss() }}
      onClick={event => { if (event.target === event.currentTarget) dismiss() }}>
      <div className="cm-dialog-inner">
        <header><h2 id={titleId}>{title}</h2><Action icon="close" variant="icon" onClick={dismiss} aria-label="بستن" /></header>
        {children}
      </div>
    </dialog>
  )
}

export function Field({ name, label, error, hint, options, textarea, numeric, type = 'text', onChange, required, ...props }) {
  const id = useId()
  const [visible, setVisible] = useState(false)
  const password = type === 'password'
  const shared = {
    ...props, name, id, required, 'aria-invalid': error ? true : undefined,
    'aria-describedby': [hint && id + '-hint', error && id + '-error'].filter(Boolean).join(' ') || undefined,
    onChange: event => onChange(name, numeric ? numeric(event.target.value) : event.target.value),
  }
  return (
    <div className="cm-field">
      <label htmlFor={id}>{label}{required && <i aria-hidden="true"> *</i>}</label>
      {options ? <select {...shared}><option value="">انتخاب کنید</option>{options.map(value => <option key={value}>{value}</option>)}</select>
        : textarea ? <textarea {...shared} rows={3} />
          : <div className={password ? 'cm-input-wrap cm-password' : 'cm-input-wrap'}>
            <input {...shared} type={visible ? 'text' : type} />
            {password && <Action icon={visible ? 'eyeOff' : 'eye'} variant="icon"
              aria-label={(visible ? 'مخفی کردن ' : 'نمایش ') + label} onClick={() => setVisible(!visible)} />}
          </div>}
      {hint && <small id={id + '-hint'}>{hint}</small>}
      {error && <small className="cm-error" id={id + '-error'}>{error}</small>}
    </div>
  )
}

export function useFields(initial) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  function change(name, value) {
    setValues(current => ({ ...current, [name]: value }))
    setErrors(current => current[name] ? { ...current, [name]: '' } : current)
  }
  function check(event, validate) {
    event.preventDefault()
    const problems = validate(values)
    setErrors(problems)
    const first = Object.keys(problems)[0]
    if (first) event.currentTarget.elements.namedItem(first)?.focus?.()
    return !first
  }
  const field = name => ({ name, value: values[name] ?? '', error: errors[name], onChange: change })
  return { values, errors, field, change, check }
}
