import React from 'react'
import './Components.css'
import footer1 from "../assets/photo_2026-03-05_02-41-10.jpg"
import footer2 from "../assets/photo_2026-03-05_02-41-17.jpg"

function Footer() {
  return (
    <div className="Footer">
        <div className='footer'>
            <div className='footer-page'>
                <a href='#' className='text-footer'>Havolalar</a>
                <a href='#' className='text1-footer'>Asosiy</a>
                <a href='#' className='text2-footer'>Biz haqimizda</a>
                <a href='#' className='text3-footer'>Bog'lanish</a>
            </div>
            <div className='img-page1'>
                <img className='img-footer2' src={footer1} alt='rasm'></img>
                <div className='text-div'>
                  <span className='footer-text'>© 2026 Manzil: Toshkent shahar Uchtepa</span>
                  <span className='footer-text'>tumani Taqachi mahallasi Ko'kcha darvoza</span>
                  <span className='footer-text'>ko'chasi 627 uy.</span>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Footer