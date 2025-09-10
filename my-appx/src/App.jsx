import React from 'react'
import Navbar from './components/navbar/Navbar'
import Home from './components/Home/Home'
import Products from './components/products/Products'
import About from './components/about/About'
import Contact from './components/contact/Contact'
import Footer from '.components/Footer/Footer'
function App() {
  return (
    <div>
    <Navbar/>
    <Home/>
    <Products/>
    <About/>
    <Contact/>
    <Footer/>
    </div>
  )
}

export default App