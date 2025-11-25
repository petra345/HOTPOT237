import React from 'react'
import './About.css'
import rice from '../assets/rice-image.png'

function About() {
  return (
    <div>
        <div className="about-logo">
            <h1>About Us</h1>
        </div>
        <div className="about-content">
    
            <div className="about-image">
                <img src={rice} alt="image" />
            </div>
    
            <div className="about-txt">
                <p>Welcome to our Cameroonian culinary haven, where <br /> tradition meets innovation in every 
                    delicious bite. We are passionate <br />about bringing you the rich, authentic <br />
                    flavors of Cameroon, crafted with love and the finest ingredients <br />
                    Our team of dedicated chefs blends age-old recipes with modern techniques to crete a dinning <br />
                    experience that transports you straights to the heart of Cameroon.
                </p>
            </div>
            
        </div>
    </div>
  )
}

export default About