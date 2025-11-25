import React from 'react'
import './Hero.css'
import rice from '../assets/rice-image.png'

function Hero() {
  return (
    <div>
        <div className="hero-txt">
            <div className="hero1">
              <h1 className='h1-txt'>Delicious Food Is Waiting For You</h1>
              <p>Our team of registered nurses and skilled healthcare Professionals provide in-home nursing</p>
              <div className="btn">
                <button className='hero-btn'>Food Menu</button>
                <button className='hero1-btn'>Drinks Menu</button>
              </div>

            </div>
            <img src={rice} alt="image" />
        </div>
    </div>
  )
}

export default Hero