import { useRef } from 'react'
import CallHero from './CallHero/CallHero'
import ContactMethods from './ContactMethods/ContactMethods'
import TicketForm from './TicketForm/TicketForm'
import Location from './Location/Location'
import {useScrollReveal} from "./hooks/useScrollReveal.js"
import "./styles/contact.css";
import Navbar from '../../componnets/Navbar/Navbar.jsx'
import Footer from '../../componnets/Footer/Footer.jsx'
import ConsultationBanner from '../../componnets/ConsultationBanner/ConsultationBanner.jsx'

function Call() {

      const page = useRef(null)
  useScrollReveal(page)
  return (
    <>
    <main className="contact-page" ref={page} dir='rtl'>
        <Navbar/>
        <CallHero/>
        <div className='contact-layout'>
            <ContactMethods/>
            <TicketForm/>
        </div>
        <Location/>
    </main>
    <ConsultationBanner/>
    <Footer/>
    </>
  )
}

export default Call