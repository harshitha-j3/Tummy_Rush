import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'
const Footer = () => {
  
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
      <div className="section-gradient-bg"></div>
        <div className="footer-content-left">
          <div>
            <img src="https://res.cloudinary.com/dchjyqudw/image/upload/v1767713639/logoo_g9m8hu.jpg" alt='logo' className='logo' />
          {/* <img className='LogoImg' src={assets.logo} alt="" /> */}
          <div className="menu-line1"></div>
          </div>
          
          <p>“Genuine happiness begins with healthy and delicious food.” <br />
          3rd block, 8th main,Koramangala, Bengaluru, Karnataka 560034
          </p>
          <div className="footer-social-icons">
            <img className='foot-icons' src={assets.facebook_icon} alt="" />
            <img className='foot-icons' src={assets.twitter_icon} alt="" />
            <img className='foot-icons' src={assets.linkedin_icon} alt="" />
            
          </div>
        </div>
        <div className="footer-content-center">
          <div>
          <h2>COMPANY</h2>
          <div className="menu-line1"></div>
          </div>
          <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div className="footer-content-right">
         <div>
         <h2>GET IN TOUCH</h2>
         <div className="menu-line2"></div>
         </div>
          <ul>
            <li>+1-233-233-123</li>
            <li>contact@tummyrush.com</li>
          </ul>
        </div>
      </div>
      <hr/>
      <p className='footer-copyright'>© Copoyright 2025 Tummy Rush- All Rights Reserved. Done by Harshitha</p>

    </div>
  )
}

export default Footer