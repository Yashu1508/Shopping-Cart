import React from 'react'
import Counter1 from './components/Counter1'
import Navbar from './components/Navbar'
import Product from './components/Product'
import Cart from './components/Cart'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

const App = () => {
  return (
    <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path='/' element={<Product />} />
     <Route path='/cart' element={<Cart />} />
    </Routes>
     
    </BrowserRouter>
  )
}

export default App
