import React from 'react'
import './Contact.css'
import rice from '../assets/rice-image.png'

function Contact() {
  return (
    <div>
        <div className="contact-header">
            <h1>Contact Us</h1>
            <p>Get in touch with us for any inquiries or feedback</p>
        </div>

        <div className="contact-div">
            <div className="contact-content">
                <input type="text" placeholder='Name' />
                <br />
                <input type="email" placeholder='Email'/>
                <br />
                <textarea placeholder='Write your message here...'></textarea>
                <br />
                <button>Send</button>
            </div>
            <div className="contact-image">
                <img src={rice} alt="image" />
            </div>
        </div>
    </div>
  )
}

export default Contact