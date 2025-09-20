import React from 'react'
import "../styles/vehicl.css";

function vehicle() {
  return (
    <div className='cars'>
        <div className='head'>
            <h1>Features Vehicles</h1>
        </div>
        <div className='carses'>
            <div className='carcard'>
                <img src="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80" alt="" />
                <h2>BMW M4 Competition</h2>
                <p>2024 • 1500 km • Automatic</p>
                <div className='flex'>
                    <h2>$149,900</h2>
                 <button>Learn More </button>
                 </div>
            </div>
            <div className='carcard'>
                <img src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80" alt="" />
                <h2>Mercedes-AMG GT</h2>
                 <p>2023 • 500 km • Automatic</p>
                 <div className='flex'>
                    <h2>$268,900</h2>
                 <button>Learn More </button>
                 </div>
            </div>
            <div className='carcard'>
                <img src="https://pictures.dealer.com/b/bramanbugatti/1234/0d78db32165a481d9d1b1c121b38fb54.jpg" alt="" />
                <h2>Bugatti</h2>
                 <p>2025 • 500 km • Manual</p>
                 <div className='flex'>
                    <h2>$390,900</h2>
                 <button>Learn More </button>
                 </div>
            </div>
        </div>
    </div>
  )
}

export default vehicle