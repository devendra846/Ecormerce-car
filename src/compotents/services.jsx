import React from 'react'
import "../styles/services.css";

function services() {
  return (
    <div className='service'>
        <div className='heading'>
            <h1>Our Services</h1>
            <p>Experience comprehensive automotive solutions tailored to your needs. From buying to maintenance, we've got you covered.</p>
        </div>
        <div className='cardshome'>
            <div className='cardhome'>
                <img src="https://www.carblogindia.com/wp-content/uploads/2023/09/rolls-royce-la-rose-noire.jpg" alt="" />
                <a href="">Market value assessment</a><br />
                <a href="">Hassle-free process</a><br />
                <a href="">Same-day payment</a> <br />
                <button className='btn'>Get Vehicle Estimate</button>
            </div>
            <div className='cardhome'>
                <img src="https://img.freepik.com/free-photo/man-buying-car_1303-13714.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
                <a href="">Extensive inventory</a><br />
                <a href="">Premium vehicles</a><br />
                <a href="">Personal shoppin</a><br />
                <button className='btn'>Browse Inventory</button>
            </div>
            <div className='cardhome'>
                <img src="https://www.sciencebuddies.org/u8ZMg_MBREnbFK5agtfVX5DqNL0=/640x480/-/https/careerdiscovery.sciencebuddies.org/cdn/Files/17329/6/automotive-technician-iStock-1157319426.jpg" alt="" />
                <a href="">Expert technicians</a><br />
                <a href="">Full maintenance</a><br />
                <a href="">Warranty options</a><br />
                <button className='btn'>Schedule Service</button>
            </div>
            <div className='cardhome'>
                <img src="https://www.membersonenj.org/wp-content/uploads/2025/04/GettyImages-2178101198.jpg" alt="" />
                <a href="">Competitive rates</a><br />
                <a href="">Quick pre-approval</a><br />
                <a href="">Flexible payments</a><br />
                <button className='btn'>Apply Now</button>
            </div>
        </div>
    </div>
  )
}

export default services