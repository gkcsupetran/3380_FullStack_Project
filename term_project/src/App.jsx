import { useState } from 'react'
import './App.css'
import Header from '../components/header'
import Footer from '../components/footer'
import OrderSummary from '../components/orderSummary'
import NavBar from '../components/navBar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <NavBar/>
      <Header heading = "Welcome to Our Transport Service!"/>
      <OrderSummary/>
      <Footer/>
    </>
  )
}

export default App
