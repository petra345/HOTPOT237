import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Menu from './Pages/Menu'
import Drinks from './Pages/Drinks'
import Reservation from './Pages/Reservation'
import Contact from './Pages/Contact'


 const router = createBrowserRouter([
        {path:'/', element:<Home/>},
        {path:'about', element:<About/>},
        {path:'Menu', element:<Menu/>},
        {path:'Drinks', element:<Drinks/>},
        {path:'Reservation', element:<Reservation/>},
        {path:'Contact', element:<Contact/>},
    ])


export default router



