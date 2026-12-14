import logo from '../../assets/logo copy.png'
import showroom from '../../assets/coming-soon/showroom.webp'
import showroomWide from '../../assets/coming-soon/showroom-wide.webp'
import showroomMobile from '../../assets/coming-soon/showroom-mobile.webp'
import './coming-soon.css'

function canGoBack() {
  if (window.history.length < 2) return false
  if (window.history.state?.cafeSangBack) return true

  const navigation = window.navigation
  const index = navigation?.currentEntry?.index ?? 0
  const previousUrl = navigation?.entries()[index - 1]?.url
  return /^https?:\/\//i.test(previousUrl || document.referrer)
}

export default function ComingSoonPage({ homeUrl = 'https://cafemadan.com/', headingRef }) {
  function goBack() {
    if (canGoBack()) {
      window.history.back()
    } else {
      window.location.replace(homeUrl)
    }
  }

  return (
    <main className="coming-soon" lang="fa" dir="rtl" aria-labelledby="coming-soon-title">
      <picture className="coming-soon__scene" aria-hidden="true">
        <source media="(max-width: 840px)" srcSet={showroomMobile} />
        <source media="(min-width: 1700px)" srcSet={showroomWide} />
        <img src={showroom} alt="" width="1536" height="1024" fetchPriority="high" />
      </picture>

      <div className="coming-soon__content">
        <div className="coming-soon__logo">
          <img src={logo} alt="کافه سنگ" width="2047" height="2047" />
        </div>

        <h1 className="coming-soon__title" id="coming-soon-title" ref={headingRef} tabIndex={-1}>
          این صفحه<br />
          در حال <em>طراحی</em> است
        </h1>

        <span className="coming-soon__divider" aria-hidden="true" />

        <p className="coming-soon__description">
          ما در حال آماده‌سازی این بخش هستیم تا به‌زودی با تجربه‌ای بهتر و کامل‌تر در اختیار شما قرار گیرد.
        </p>

        <div className="coming-soon__actions">
          <a className="coming-soon__action coming-soon__action--home" href={homeUrl}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
              strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <path d="M2 11.75 12 3l10 8.75M4.75 10v10.5h5v-5.25h4.5v5.25h5V10" />
            </svg>
            <span>بازگشت به صفحه اصلی</span>
          </a>
          <button type="button" className="coming-soon__action coming-soon__action--back" onClick={goBack}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65"
              strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <path d="M4 12h15m-6-6 6 6-6 6" />
            </svg>
            <span>بازگشت به صفحه قبل</span>
          </button>
        </div>
      </div>
    </main>
  )
}
