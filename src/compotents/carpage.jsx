import React from 'react'
import "../styles/carpage.css";

function carpage() {
  return (
      <div className="details">
        <div className="detailssidebar">
          <img src="https://static0.topspeedimages.com/wordpress/wp-content/uploads/2023/01/befunky-design.jpg?q=49&fit=crop&w=825&dpr=2" alt="" />
          <div className='carpaged'>
             <div className="details1">
          <h1>BMW</h1>
          <a href="">2025</a><br />
          <a href="">Automatic</a><br />
        </div>
        <div className="details2">
           <a href="">New</a><br />
          <a href="">Black</a><br />
          <a href="">100 km</a><br />
        </div>

          </div>
          <button className='buy258'>Buy Online</button>
          <button className='call'>Call Now</button>
          <button className='view'>View Full Details</button>
        </div>
      </div>
  )
}

export default carpage