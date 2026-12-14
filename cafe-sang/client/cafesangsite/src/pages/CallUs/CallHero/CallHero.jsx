const assets = import.meta.env.BASE_URL
import "../styles/contact.css";

export default function CallHero() {
  return (
    <section className="contact-hero" aria-labelledby="page-title">
      <div className="hero-copy">
        <img className="brand-logo" src={`${assets}brand/cafe-sang-logo.webp`}
          alt="لوگوی کافه سنگ" width="72" height="112" />
        <h1 id="page-title">تماس با ما</h1>
        <p>برای مشاوره درباره انتخاب سنگ، استعلام قیمت یا پرسش درباره سفارش با ما در ارتباط باشید.</p>
      </div>
      <picture className="hero-art">
        <source media="(max-width: 700px)" srcSet={`${assets}images/hero-small.webp`} />
        <img src={`${assets}images/hero.webp`} width="1920" height="640" fetchPriority="high"
          alt="نمونه‌های تراورتن و مرمر تیره در نمایشگاه سنگ" />
      </picture>
    </section>
  )
}
