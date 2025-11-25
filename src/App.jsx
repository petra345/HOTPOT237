import React from 'react'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import Menu from './Pages/Menu'
import Drinks from './Pages/Drinks'
import About from './Pages/About'
import Home from './Pages/Home'
import Reservation from './Pages/Reservation'
import Contact from './Pages/Contact'
import Routing from './Routing'

function App() {
  return (
    <div>
      <Home/>
      <About/>
      <Menu/>
      <Drinks/>
      <Reservation/>
      <Contact/>
    </div>
  )
}

export default App