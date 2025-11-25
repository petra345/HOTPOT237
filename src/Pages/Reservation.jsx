import React from 'react'
import './Reservation.css'
import rice from '../assets/rice-image.png'
function Reservation() {
  return (
    <div>
        <div className="reservation-header">
            <h1>Reservation</h1>
        </div>

        <div className="div1">
            <div className="reservation-image">
                <img src={rice} alt="image" />
            </div>
            <div className="reservation-content">
                <h2>Book a Table</h2>
                <p>Reserve your table at HotPot237 and enjoy the best of Cameroonian cuisine</p>
                <input type="text" placeholder='Name'/>
                <br />
                <input type="email" placeholder='Email'/>
                <br />
                <input type="phone" placeholder='Phone'/>
                <br />
                <input type="Date" placeholder='Date'/>
                <br />
                <button>Reserve</button>
            </div>
        </div>

    </div>
  )
}

export default Reservation