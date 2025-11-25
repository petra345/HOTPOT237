import React from 'react'
import './Menu.css'
import eru from '../assets/eru-fufu.jpg'
import eru2 from '../assets/eru-garri.jpg'
import jollof from '../assets/jollof-rice.jpg'
import ndole from '../assets/ndole.jpg'
import fish from '../assets/grilled-fish.jpg'
import kati from '../assets/kati-kati.jpg'
import achu from '../assets/achu.jpg'
import Ekwang from '../assets/Ekwang.jpg'
import Navbar from '../Components/Navbar'

function Menu() {
  return (
    <div className='menu'>
          <h1>Our Food Menu</h1>
        <div className="menu-container">
        <div className="menu2">
            <div className="eru1">
                <img src={eru} alt="image" />
                <p>WaterFuFu and Eru</p>
                <p>1500frs</p>
                <button>Order Now</button>
            </div>
            <div className="eru2">
                <img src={eru2} alt="image" />
                <p>Garri and Eru</p>
                <p>1500frs</p>
                <button>Order Now</button>
            </div>
            <div className="jollof">
                <img src={jollof} alt="image" />
                <p>Jollof Rice and Chicken</p>
                <p>1500frs</p>
                <button>Order Now</button>
            </div>
        </div>

        <div className="menu2">
            <div className="ndole">
                <img src={ndole} alt="image" />
                <p>Ndole and Plantain</p>
                <p>1000frs</p>
                <button>Order Now</button>
            </div>
            <div className="fish">
                <img src={fish} alt="image" />
                <p>Roasted Fish</p>
                <p>1000frs</p>
                <button>Order Now</button>
            </div>
            <div className="kati">
                <img src={kati} alt="image" />
                <p>Kati-Kati and FuFu-Corn</p>
                <p>1500frs</p>
                <button>Order Now</button>
            </div>
        </div>

        <div className="menu2">
            <div className="achu">
                <img src={achu} alt="image" />
                <p> Achu</p>
                <p>1500frs</p>
                <button>Order Now</button>
            </div>
            <div className="ekwang">
                <img src={Ekwang} alt="image" />
                <p>Ekwang</p>
                <p>2000frs</p>
                <button>Order Now</button>
            </div>
        </div>
        </div>
        </div>
  )
}

export default Menu