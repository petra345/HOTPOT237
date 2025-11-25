import React from 'react'
import './Drinks.css'
import beer1 from '../assets/33-export.jpg'
import beer2 from '../assets/beaufort.jpg'
import beer3 from '../assets/booster.jpg'
import beer4 from '../assets/castel.jpg'
import beer5 from '../assets/dopell.jpg'
import beer6 from '../assets/kadji-beer.jpg'
import beer7 from '../assets/djino.jpg'
import beer8 from '../assets/orangina.jpg'
import beer9 from '../assets/top-pamplemousse.jpg'
import beer10 from '../assets/top-ananas.jpg'
import beer11 from '../assets/top-grenadine.jpg'

function Drinks() {
  return (
       <div className='drinks'>
                <h1>Our Drinks Menu</h1>
              <div className="drinks-container">
              <div className="drinks2">
                  <div className="export">
                      <img src={beer1} alt="image" />
                      <p>33-Export</p>
                      <p>750frs</p>
                      <button>Order Now</button>
                  </div>
                  <div className="booster">
                      <img src={beer3} alt="image" />
                      <p>Booster</p>
                      <p>750frs</p>
                      <button>Order Now</button>
                  </div>
                  <div className="castel">
                      <img src={beer4} alt="image" />
                      <p>Castel</p>
                      <p>750frs</p>
                      <button>Order Now</button>
                  </div>
              </div>
      
              <div className="drinks2">
                  <div className="kadji">
                      <img src={beer6} alt="image" />
                      <p>kadji</p>
                      <p>750frs</p>
                      <button>Order Now</button>
                  </div>
                  <div className="djino">
                      <img src={beer7} alt="image" />
                      <p>Djino</p>
                      <p>1000frs</p>
                      <button>Order Now</button>
                  </div>
                  <div className="orangina">
                      <img src={beer8} alt="image" />
                      <p>Orangina</p>
                      <p>900frs</p>
                      <button>Order Now</button>
                  </div>
              </div>
      
              <div className="drinks2">
                  <div className="pamplemousse">
                      <img src={beer9} alt="image" />
                      <p>Top-Pamplemousse</p>
                      <p>500frs</p>
                      <button>Order Now</button>
                  </div>
                  <div className="ananas">
                      <img src={beer10} alt="image" />
                      <p>Top-Ananas</p>
                      <p>500frs</p>
                      <button>Order Now</button>
                  </div>
                  </div>
              </div>
              </div>

  )
}

export default Drinks