import { ArrowUpLeft, MapPin } from 'lucide-react'
import { contact } from '../data/contact.js'
import "../styles/contact.css";

export default function Location() {
  return (
    <section className="location" id="location" aria-labelledby="location-title" data-reveal>
      <div className="location-top">
        <div>
          <h2 id="location-title">آدرس و موقعیت روی نقشه</h2>
          <address><MapPin size={17} aria-hidden="true" />{contact.address}</address>
        </div>
        <a className="outline-button" href={contact.maps} target="_blank" rel="noopener noreferrer">
          باز کردن در گوگل مپ
          <ArrowUpLeft size={17} aria-hidden="true" />
        </a>
      </div>
      <div className="map-frame">
        <iframe src={contact.mapsEmbed} title="موقعیت دانشکده اقتصاد دانشگاه تهران در گوگل مپ"
          width="1120" height="380" allowFullScreen loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin" />
      </div>
    </section>
  )
}
