
import { useState } from 'react'

import {
  Action,
  Field,
  Icon,
  PageTitle,
  SectionTitle,
  useFields
} from '../../../componnets/AccountUI/AccountUI.jsx'

import { useAccount } from '../Context/AccountContext.jsx'

import {
  phoneDigits,
  validatePassword,
  validateProfile
} from '../utils/validation.js'

import '../Account.css'


function EditProfile({ profile, onSave, onCancel }) {

  const fields = useFields(profile)

  return (
    <form
      className="cm-form"
      method="post"
      noValidate
      onSubmit={event => {
        if (fields.check(event, validateProfile)) {
          onSave(fields.values)
        }
      }}
    >

      <div className="cm-form-grid">

        <Field
          {...fields.field('name')}
          label="نام و نام خانوادگی"
          autoComplete="name"
          required
        />

        <Field
          {...fields.field('mobile')}
          label="شماره موبایل"
          type="tel"
          dir="ltr"
          inputMode="numeric"
          numeric={phoneDigits}
          required
        />

        <Field
          {...fields.field('email')}
          label="ایمیل (اختیاری)"
          type="email"
          dir="ltr"
          autoComplete="email"
        />

      </div>

      <div className="cm-dialog-actions">

        <Action
          variant="outline"
          onClick={onCancel}
        >
          انصراف
        </Action>

        <Action
          type="submit"
          icon="check"
        >
          ذخیرهٔ تغییرات
        </Action>

      </div>

    </form>
  )
}


function PasswordSection() {

  const fields = useFields({
    current: '',
    next: '',
    confirmation: ''
  })

  const [notice, setNotice] = useState(false)

  function submit(event) {

    setNotice(false)

    if (!fields.check(event, validatePassword)) {
      return
    }

    fields.change('current', '')
    fields.change('next', '')
    fields.change('confirmation', '')

    setNotice(true)
  }

  return (
    <section className="cm-panel cm-pad">

      <SectionTitle title="تغییر رمز عبور">
        رمز جدید حداقل ۸ کاراکتر داشته باشد.
      </SectionTitle>

      <form
        className="cm-form"
        method="post"
        noValidate
        onChange={() => setNotice(false)}
        onSubmit={submit}
      >

        <div className="cm-form-grid">

          <Field
            {...fields.field('current')}
            label="رمز عبور فعلی"
            type="password"
            dir="ltr"
            autoComplete="current-password"
            required
          />

          <Field
            {...fields.field('next')}
            label="رمز عبور جدید"
            type="password"
            dir="ltr"
            autoComplete="new-password"
            required
          />

          <Field
            {...fields.field('confirmation')}
            label="تکرار رمز عبور جدید"
            type="password"
            dir="ltr"
            autoComplete="new-password"
            required
          />

        </div>

        <div className="cm-dialog-actions">

          <Action
            icon="lock"
            type="submit"
          >
            تغییر رمز عبور
          </Action>

        </div>

        <div role="status">
          {notice && (
            <p className="cm-form-notice">
              تغییر واقعی رمز پس از اتصال به سامانهٔ حساب کاربری انجام می‌شود.
            </p>
          )}
        </div>

      </form>

    </section>
  )
}


export default function Profile() {

  const { state } = useAccount()

  const profile = state.profile

  const [editing, setEditing] = useState(false)
  const [saved, setSaved] = useState(false)

  return (
    <>

      <PageTitle title="اطلاعات حساب کاربری">
        مشخصات تماس و رمز حساب خود را مدیریت کنید.
      </PageTitle>

      <div className="cm-profile">

        <section className="cm-panel cm-pad">

          <SectionTitle
            title="مشخصات حساب"
            action={
              !editing && (
                <Action
                  variant="outline"
                  icon="edit"
                  onClick={() => {
                    setSaved(false)
                    setEditing(true)
                  }}
                >
                  ویرایش اطلاعات
                </Action>
              )
            }
          />

          {editing ? (

            <EditProfile
              profile={profile}
              onCancel={() => setEditing(false)}
              onSave={updatedProfile => {
                state.saveProfile(updatedProfile)
                setEditing(false)
                setSaved(true)
              }}
            />

          ) : (

            <div className="cm-profile-card">

              <span className="cm-profile-avatar">
                <Icon name="user" />
              </span>

              <dl className="cm-address-info">

                <div>
                  <dt>نام و نام خانوادگی</dt>
                  <dd>{profile.name}</dd>
                </div>

                <div>
                  <dt>شماره موبایل</dt>
                  <dd>
                    <bdi>{profile.mobile}</bdi>
                  </dd>
                </div>

                <div>
                  <dt>ایمیل</dt>
                  <dd>
                    {profile.email ? (
                      <bdi>{profile.email}</bdi>
                    ) : (
                      'ثبت نشده'
                    )}
                  </dd>
                </div>

              </dl>

            </div>

          )}

          <div role="status">
            {saved && (
              <p className="cm-form-notice">
                تغییرات در همین پیش‌نمایش اعمال شد.
              </p>
            )}
          </div>

        </section>

        <PasswordSection />

      </div>

    </>
  )
}
