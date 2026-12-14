
import { useState } from 'react'

import { useAccount } from '../Context/AccountContext.jsx'

import {
  Action,
  Badge,
  Dialog,
  Icon,
  PageTitle,
  StateView
} from '../../../componnets/AccountUI/AccountUI.jsx'

import AddressForm from '../../../componnets/AddressForm/AddressForm.jsx'

import '../Account.css'


export default function Addresses() {

  const { state } = useAccount()

  const addresses = state.addresses || []

  const [editor, setEditor] = useState(null)
  const [removal, setRemoval] = useState(null)

  const create = () => setEditor({ address: null })


  return (
    <>
      <PageTitle
        title="آدرس‌های من"
        action={
          <Action icon="plus" onClick={create}>
            افزودن آدرس جدید
          </Action>
        }
      >
        نشانی‌های تحویل و آدرس پیش‌فرض را مدیریت کنید.
      </PageTitle>


      {addresses.length ? (

        <div className="cm-addresses">

          {addresses.map(address => (

            <article
              key={address.id}
              className="cm-panel cm-address"
            >

              <header>
                <div>
                  <span className="cm-overview-icon">
                    <Icon name="pin" />
                  </span>

                  <h2>{address.title}</h2>
                </div>

                {address.primary && (
                  <Badge tone="delivered">
                    آدرس پیش‌فرض
                  </Badge>
                )}
              </header>


              <dl className="cm-address-info">

                <div>
                  <dt>گیرنده</dt>
                  <dd>{address.recipient}</dd>
                </div>

                <div>
                  <dt>شماره تماس</dt>
                  <dd>
                    <bdi>{address.mobile}</bdi>
                  </dd>
                </div>

                <div>
                  <dt>نشانی</dt>
                  <dd>
                    {address.province}، {address.city}، {address.address}

                    {address.plaque && '، پلاک ' + address.plaque}

                    {address.unit && '، واحد ' + address.unit}
                  </dd>
                </div>

                <div>
                  <dt>کد پستی</dt>
                  <dd>
                    <bdi>{address.postal}</bdi>
                  </dd>
                </div>

                {address.note && (
                  <div>
                    <dt>توضیحات</dt>
                    <dd>{address.note}</dd>
                  </div>
                )}

              </dl>


              <footer>

                <Action
                  variant="outline"
                  icon="edit"
                  onClick={() => setEditor({ address })}
                >
                  ویرایش
                </Action>

                <Action
                  variant="quiet"
                  icon="trash"
                  onClick={() => setRemoval(address)}
                >
                  حذف
                </Action>

                {!address.primary && (
                  <Action
                    variant="quiet"
                    icon="check"
                    onClick={() => state.setDefaultAddress(address.id)}
                  >
                    انتخاب به‌عنوان پیش‌فرض
                  </Action>
                )}

              </footer>

            </article>

          ))}

        </div>

      ) : (

        <StateView
          icon="pin"
          title="هنوز آدرسی ثبت نکرده‌اید."
          action={
            <Action icon="plus" onClick={create}>
              افزودن اولین آدرس
            </Action>
          }
        />

      )}


      {/* Add / Edit Address */}

      {editor && (

        <Dialog
          title={editor.address ? 'ویرایش آدرس' : 'افزودن آدرس'}
          onDismiss={() => setEditor(null)}
        >

          <AddressForm
            address={editor.address}
            profile={state.profile}
            onCancel={() => setEditor(null)}
            onSave={address => {
              state.saveAddress(address)
              setEditor(null)
            }}
          />

        </Dialog>

      )}


      {/* Remove Address */}

      {removal && (

        <Dialog
          title="حذف آدرس"
          onDismiss={() => setRemoval(null)}
        >

          <p>
            آدرس «{removal.title}» از فهرست این پیش‌نمایش حذف شود؟
          </p>

          <div className="cm-dialog-actions">

            <Action
              variant="outline"
              onClick={() => setRemoval(null)}
            >
              انصراف
            </Action>

            <Action
              icon="trash"
              onClick={() => {
                state.removeAddress(removal.id)
                setRemoval(null)
              }}
            >
              حذف آدرس
            </Action>

          </div>

        </Dialog>

      )}

    </>
  )
}
