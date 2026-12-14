import logo from '../../../assets/logo.png'
import lobby from '../../../assets/auth-background.webp'
import lobbyMobile from '../../../assets/auth-background-mobile.webp'
import AuthVisualPanel from '../AuthVisualPanel/AuthVisualPanel'

export default function AuthLayout({ visual, children }) {
  return (
    <main className="auth-page">
      <picture className="auth-scene" aria-hidden="true">
        <source media="(max-width: 700px), (max-width: 1180px) and (orientation: portrait)" srcSet={lobbyMobile} />
        <img src={lobby} alt="" width="1672" height="941" fetchPriority="high" />
      </picture>

      <div className="auth-card">
        <div className="auth-form-side">
          <div className="auth-brand">
            <img src={logo} alt="کافه سنگ" width="2047" height="2047" />
          </div>
          {children}
        </div>
        <AuthVisualPanel visual={visual} />
      </div>
    </main>
  )
}
