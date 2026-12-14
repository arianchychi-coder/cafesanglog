
import { ArrowUpLeft, Mail, Phone } from 'lucide-react'
import { FaInstagram } from 'react-icons/fa'  
import { contact } from '../data/contact.js'
import "../styles/contact.css";

const methods = [
  { title: 'تلفن تماس', text: contact.phone, Icon: Phone, href: contact.phoneHref },
  { title: 'ایمیل', text: contact.email, Icon: Mail, href: `mailto:${contact.email}` },
  {
    title: 'اینستاگرام',
    text: `@${contact.instagramHandle}`,
    Icon: FaInstagram,
    href: contact.instagram,
    external: true
  },
]

export default function ContactMethods() {
  return (
    <section
      className="contact-methods"
      aria-labelledby="contact-methods-title"
      data-reveal
    >
      <h2 id="contact-methods-title">راه‌های ارتباطی</h2>

      <ul className="method-list">
        {methods.map(({ title, text, Icon, href, external }) => (
          <li key={title}>
            <a
              className="method-link"
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
            >
              <span className="method-icon">
                <Icon size={20} aria-hidden="true" />
              </span>

              <span className="method-copy">
                <strong>{title}</strong>
                <span className="method-detail" dir="ltr">
                  {text}
                </span>
              </span>

              <ArrowUpLeft
                className="method-arrow"
                size={16}
                aria-hidden="true"
              />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
