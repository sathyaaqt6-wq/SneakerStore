import { useState } from 'react'
import '../App.css'
import Header from '../components/Header'
import HeroSection from '../components/HeroSection'
import Product from '../components/Product'
import Login from '../components/Login'
// import ForgotPassword from './components/ForgotPassword'
import Home from '../components/Home'
import About from '../components/About'
import InputStepPIN from '../components/InputStepPIN'
import Dashboard from '../page/Dashboard'
import ProductDashboard from '../page/ProductDashboard'
import Order from '../page/Order'
import Custhomer from '../page/Customer' // Assuming you have a Customer component
import Contact from '../components/Contact'
import Rout from './Rout'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
    <Header />
    <HeroSection />
    <Product />
    <Login />
    {/* <ForgotPassword /> */}
    <Home />
    <About />
    <InputStepPIN />
    <Dashboard />
    <ProductDashboard />
    <Order />
    <Custhomer /> {/* Assuming you have a Customer component */}
    <Contact />
    {/* <Rout /> */}
   </div>
  )
}

export default App
