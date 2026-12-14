
import { useEffect, useRef, useState } from 'react'
import {
  NavLink,
  Outlet,
  useLocation,
  useNavigate
} from 'react-router-dom'

import logo from '../../../assets/logo.png'
import quarry from '../../../assets/account/seller-promo.webp'

import { accountLinks, sellerPath, shopUrl } from '../routes.js'

import {
  Action,
  Dialog,
  Icon
} from '../../../componnets/AccountUI/AccountUI.jsx'

import { AccountProvider } from '../Context/AccountContext.jsx'


import "../Account.css"


function BrandMark() {
  return (
    <span className="cm-logo-frame">
      <img
        src={logo}
        alt="لوگوی کافه معدن"
        width="2047"
        height="2047"
      />
    </span>
  )
}


function Avatar({ name = '' }) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part[0])
    .join('‌')

  return (
    <span className="cm-avatar" aria-hidden="true">
      {initials || 'ک‌م'}
    </span>
  )
}


function Sidebar({ onNavigate, onLogout }) {
  const navigate = useNavigate()
  return (
    <div className="cm-sidebar-inner">

      <NavLink
        className="cm-brand"
        to="/account"
        onClick={onNavigate}
        end
        aria-label="پیشخوان کافه معدن"
      >
        <BrandMark />

        <span>
          <strong>کافه معدن</strong>
          <small>حساب کاربری</small>
        </span>
      </NavLink>

      <nav
        className="cm-nav"
        aria-label="بخش‌های حساب کاربری"
      >
        {accountLinks.map(link => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === '/account'}
            onClick={onNavigate}
            className={({ isActive }) =>
              `cm-nav-item${isActive ? ' active' : ''}`
            }
          >
            {({ isActive }) => (
              <>
                <Icon name={link.icon} />

                <span>{link.title}</span>

                {isActive && (
                  <Icon name="chevron" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="cm-sidebar-end">

        <NavLink
          className={({ isActive }) =>
            `cm-sidebar-promo${isActive ? ' active' : ''}`
          }
          to={sellerPath}
          onClick={onNavigate}
        >
          <img
            src={quarry}
            alt=""
            width="720"
            height="360"
            loading="lazy"
          />

          <span className="cm-promo-icon">
            <Icon name="store" />
          </span>

          <strong>فروشنده کافه معدن شوید</strong>

          <span>
            درخواست فروشندگی
            <Icon name="left" />
          </span>
        </NavLink>

        <button
          className="cm-nav-item cm-logout"
          onClick={()=>navigate("/")}
        >
          <Icon name="logout" />
          <span>خروج از حساب کاربری</span>
        </button>

      </div>
    </div>
  )
}


// این کامپوننت داخل AccountProvider اجرا می‌شود
function AccountLayoutContent() {

  const navigate = useNavigate()
  const location = useLocation()

  const [menu, setMenu] = useState(false)
  const [logout, setLogout] = useState(false)

  const main = useRef(null)

  const route = accountLinks.find(link =>
    link.path === location.pathname
  )

  const title =
    location.pathname === '/account'
      ? 'پیشخوان حساب کاربری'
      : route?.title || 'حساب کاربری'


  function closeMenu() {
    setMenu(false)
  }


  function askLogout() {
    setMenu(false)
    setLogout(true)
  }


  function handleLogout() {
    setLogout(false)
    navigate('/login', { replace: true })
  }


  useEffect(() => {
    setMenu(false)

    main.current
      ?.querySelector('h1')
      ?.focus({ preventScroll: true })

    window.scrollTo({
      top: 0,
      behavior: 'auto'
    })

  }, [location.pathname])


  return (
    <div
      className="cm-account"
      lang="fa"
      dir="rtl"
    >

      <a
        className="cm-skip"
        href="#account-main"
      >
        پرش به محتوای حساب
      </a>


      <aside className="cm-sidebar">
        <Sidebar
          onNavigate={closeMenu}
          onLogout={askLogout}
        />
      </aside>


      <div className="cm-workspace">

        <header className="cm-topbar">

          <div className="cm-topbar-location">

            <Action
              variant="icon"
              className="cm-menu-toggle"
              icon="menu"
              aria-label="باز کردن منوی حساب"
              aria-haspopup="dialog"
              aria-expanded={menu}
              onClick={() => setMenu(true)}
            />

            <NavLink
              className="cm-topbar-brand"
              to="/account"
              aria-label="پیشخوان کافه معدن"
            >
              <BrandMark />
            </NavLink>

            <span>{title}</span>

          </div>


          <div className="cm-topbar-user">

            <Action
              variant="outline"
              className="cm-shop-link"
              icon="up"
              iconAfter
              href={shopUrl}
              title="بازگشت به فروشگاه"
              aria-label="بازگشت به فروشگاه"
            >
              بازگشت به فروشگاه
            </Action>

            <Avatar name="کاربر کافه معدن" />

            <strong>کاربر کافه معدن</strong>

          </div>

        </header>


        <main
          id="account-main"
          className="cm-main"
          ref={main}
          tabIndex="-1"
        >
          <div
            className="cm-page-enter"
            key={location.pathname}
          >
            <Outlet />
          </div>
        </main>

      </div>


      {menu && (
        <Dialog
          title="منوی حساب"
          drawer
          onDismiss={closeMenu}
        >
          <Sidebar
            onNavigate={closeMenu}
            onLogout={askLogout}
          />
        </Dialog>
      )}


      {logout && (
        <Dialog
          title="خروج از حساب کاربری"
          onDismiss={() => setLogout(false)}
        >
          <p>
            آیا مطمئن هستید که می‌خواهید از حساب کاربری خارج شوید؟
          </p>

          <div className="cm-dialog-actions">

            <Action
              variant="outline"
              onClick={() => setLogout(false)}
            >
              ادامه در پنل
            </Action>

            <Action
              onClick={handleLogout}
              icon="logout"
            >
              خروج
            </Action>

          </div>
        </Dialog>
      )}

    </div>
  )
}


// کامپوننت اصلی
export default function AccountLayout() {
  return (
    <AccountProvider>
      <AccountLayoutContent />
    </AccountProvider>
  )
}
