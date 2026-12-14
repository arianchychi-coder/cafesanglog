import { Action, Field, useFields } from '../AccountUI/AccountUI.jsx'
import { provinces } from '../../pages/Profile/data/demo.js'
import { phoneDigits, postalDigits, validateAddress } from '../../pages/Profile/utils/validation.js'

export default function AddressForm({ address, profile, onSave, onCancel }) {
  const fields = useFields(address ?? { title: '', recipient: profile.name, mobile: profile.mobile, province: '', city: '', address: '', plaque: '', unit: '', postal: '', note: '', primary: false })
  function submit(event) {
    if (fields.check(event, validateAddress)) onSave(fields.values)
  }
  return (
    <form className="cm-form" onSubmit={submit} method="post" noValidate>
      <div className="cm-form-grid">
        <Field {...fields.field('title')} label="عنوان آدرس" required />
        <Field {...fields.field('recipient')} label="نام گیرنده" autoComplete="name" required />
        <Field {...fields.field('mobile')} label="شماره موبایل" type="tel" dir="ltr" inputMode="numeric" numeric={phoneDigits} required />
        <Field {...fields.field('province')} label="استان" options={provinces} required />
        <Field {...fields.field('city')} label="شهر" required />
        <Field {...fields.field('postal')} label="کد پستی" dir="ltr" inputMode="numeric" numeric={postalDigits} autoComplete="postal-code" required />
        <div className="cm-wide"><Field {...fields.field('address')} label="آدرس کامل" textarea autoComplete="street-address" required /></div>
        <Field {...fields.field('plaque')} label="پلاک" />
        <Field {...fields.field('unit')} label="واحد (اختیاری)" />
        <div className="cm-wide"><Field {...fields.field('note')} label="توضیحات تحویل (اختیاری)" textarea /></div>
      </div>
      <label className="cm-check"><input type="checkbox" checked={fields.values.primary} onChange={event => fields.change('primary', event.target.checked)} /> به‌عنوان آدرس پیش‌فرض انتخاب شود.</label>
      <div className="cm-dialog-actions"><Action variant="outline" onClick={onCancel}>انصراف</Action><Action type="submit" icon="check">ذخیرهٔ آدرس</Action></div>
    </form>
  )
}
