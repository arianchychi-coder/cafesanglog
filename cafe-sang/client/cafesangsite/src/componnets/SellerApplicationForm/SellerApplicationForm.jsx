import { useEffect, useId, useRef, useState } from 'react'
import { activityTypes, provinces, stoneTypes } from '../../pages/Profile/data/demo.js'
import { phoneDigits, validateSeller } from '../../pages/Profile/utils/validation.js'
import { Action, Field, Icon, useFields } from '../AccountUI/AccountUI.jsx'
import FileUpload from '../FileUpload/FileUpload.jsx'

function StonePicker({ selected, error, onChange }) {
  const id = useId()
  function toggle(stone) {
    onChange(selected.includes(stone) ? selected.filter(item => item !== stone) : [...selected, stone])
  }
  return (
    <fieldset className="cm-stone-picker" aria-describedby={error ? id : undefined} aria-invalid={error ? true : undefined}>
      <legend>چه سنگ‌ها و محصولاتی عرضه می‌کنید؟</legend>
      <div>{stoneTypes.map((stone, index) => (
        <label key={stone}>
          <input name={index === 0 ? 'stones' : 'stone-' + index} type="checkbox" checked={selected.includes(stone)} onChange={() => toggle(stone)} />
          <span><Icon name={selected.includes(stone) ? 'check' : 'plus'} />{stone}</span>
        </label>
      ))}</div>
      {error && <small id={id} className="cm-error">{error}</small>}
    </fieldset>
  )
}

export default function SellerApplicationForm({ profile, prefill, navigate, termsUrl }) {
  const fields = useFields({ name: profile.name, mobile: profile.mobile, company: '', activity: '', otherActivity: '', province: '', city: '', address: '', stones: [], otherStone: '', note: '', agreement: false, ...prefill })
  const [files, setFiles] = useState([])
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState(false)
  const timer = useRef(null)
  const termsError = useId()
  useEffect(() => () => window.clearTimeout(timer.current), [])
  function submit(event) {
    setNotice(false)
    if (!fields.check(event, validateSeller) || busy) return
    setBusy(true)
    timer.current = window.setTimeout(() => { setBusy(false); setNotice(true) }, 400)
  }

  return (
    <form className="cm-form cm-seller-form" onSubmit={submit} method="post" noValidate aria-busy={busy}
      onChange={() => setNotice(false)}>
      <section className="cm-panel cm-pad cm-seller-group" style={{ '--entry-index': 0 }}>
        <h2>اطلاعات متقاضی</h2>
        <div className="cm-form-grid">
          <Field {...fields.field('name')} label="نام و نام خانوادگی" required />
          <Field {...fields.field('mobile')} label="شماره موبایل" type="tel" dir="ltr" inputMode="numeric" numeric={phoneDigits} required />
        </div>
      </section>
      <section className="cm-panel cm-pad cm-seller-group" style={{ '--entry-index': 1 }}>
        <h2>اطلاعات کسب‌وکار</h2>
        <div className="cm-form-grid">
          <Field {...fields.field('company')} label="نام مجموعه یا کسب‌وکار" required />
          <Field {...fields.field('activity')} label="نوع فعالیت" options={activityTypes} required />
          {fields.values.activity === 'سایر' && <div className="cm-wide"><Field {...fields.field('otherActivity')} label="توضیح نوع فعالیت" required /></div>}
          <Field {...fields.field('province')} label="استان محل فعالیت" options={provinces} required />
          <Field {...fields.field('city')} label="شهر محل فعالیت" required />
          <div className="cm-wide"><Field {...fields.field('address')} label="آدرس دقیق محل فعالیت" textarea required /></div>
        </div>
      </section>
      <section className="cm-panel cm-pad cm-seller-group" style={{ '--entry-index': 2 }}>
        <h2>اطلاعات محصولات</h2>
        <StonePicker selected={fields.values.stones} error={fields.errors.stones} onChange={stones => fields.change('stones', stones)} />
        {fields.values.stones.includes('سایر سنگ‌ها') && <Field {...fields.field('otherStone')} label="نوع سنگ یا محصول دیگر" required />}
      </section>
      <section className="cm-panel cm-pad cm-seller-group" style={{ '--entry-index': 3 }}>
        <h2>مدارک و مجوزها <small>اختیاری</small></h2>
        <p>جواز کسب، پروانهٔ بهره‌برداری یا مدرک مرتبط با فعالیت تجاری.</p>
        <FileUpload files={files} onChange={setFiles} />
      </section>
      <section className="cm-panel cm-pad cm-seller-group" style={{ '--entry-index': 4 }}>
        <h2>توضیحات تکمیلی</h2>
        <Field {...fields.field('note')} label="توضیحات تکمیلی (اختیاری)" textarea placeholder="در صورت نیاز، درباره محصولات، زمینه فعالیت یا شرایط همکاری خود توضیح دهید." />
      </section>
      <section className="cm-panel cm-pad cm-seller-group" style={{ '--entry-index': 5 }}>
        <h2>شرایط همکاری</h2>
        <label className="cm-check">
          <input name="agreement" type="checkbox" required checked={fields.values.agreement}
            aria-invalid={fields.errors.agreement ? true : undefined} aria-describedby={fields.errors.agreement ? termsError : undefined}
            onChange={event => fields.change('agreement', event.target.checked)} />
          قوانین و شرایط همکاری با کافه معدن را مطالعه کرده و می‌پذیرم.
        </label>
        {termsUrl && <Action href={termsUrl} variant="quiet" icon="up" iconAfter>مشاهدهٔ شرایط همکاری</Action>}
        {fields.errors.agreement && <small id={termsError} className="cm-error">{fields.errors.agreement}</small>}
      </section>
      <div className="cm-seller-actions">
        <Action href="/account" navigate={navigate} variant="outline">بازگشت به حساب کاربری</Action>
        <Action icon={busy ? 'clock' : 'left'} iconAfter type="submit" disabled={busy}>{busy ? 'در حال بررسی فرم…' : 'ثبت درخواست فروشندگی'}</Action>
      </div>
      <div role="status">{notice && <p className="cm-form-notice">فرم بررسی شد. ثبت واقعی درخواست و ارسال مدارک پس از اتصال به سامانه انجام می‌شود.</p>}</div>
    </form>
  )
}
