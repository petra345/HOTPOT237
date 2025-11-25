import React from 'react'
import './Navbar.css'
import Routing from '../Routing'
import image from '../assets/logo.png'

function Navbar() {
  return (
    <div className='nav-container'>
        <h1>HOTPOT237</h1>

        <div className="links">
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="About">About</a></li>
            <li><a href="Menu">Food Menu</a></li>
            <li><a href="Drinks">Drinks Menu</a></li>
            <li><a href="Reservation">Reservation</a></li>
            <li><a href="Contact">Contact</a></li>
          </ul>
        </div>
    </div>
  )
}

export default Navbar