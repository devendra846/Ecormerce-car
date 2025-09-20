import React from 'react'
import "../styles/form.css";

export default function form() {
  return (
    <div className='forms'>
        <div className='form1'>
          <div className="section">
            <img src="https://snazzy-douhua-c09af5.netlify.app/logo.jpg" alt="" /> <br />
            <a href="">21 Victoria Avenue, Castle Hill, NSW 2154</a><br />
            <a href="">02 9659 1888</a><br />
            <a href="">sales@theautogallery.com.au</a><br />
            <a href="">Dealer Licence: MD40136</a><br />
          </div>
          <div className="section">
            <h1>Quick Links</h1>
            <a href="">Home</a><br />
            <a href="">Buy A Car</a><br />
            <a href="">Sell Your Car</a><br />
            <a href="">Service & Maintenance</a><br />
            <a href="">Financing</a><br />
            <a href="">Brands</a><br />
          </div>
          <div className="section">
            <h1>Stay Connected</h1>
            <input type="text" placeholder='Search your Dream car'/>
          </div>
  
        </div>
        <div className='section1'>
          <a href="">© 2025 The Auto Gallery. All rights reserved.</a>
        </div>
    </div>
  )
}
