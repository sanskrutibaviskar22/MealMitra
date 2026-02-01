import { useState } from 'react'
import './App.css'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import Signup from './pages/Signup'
import { Route, Routes } from 'react-router-dom'
import Meals from './pages/Meals'
import Details from './pages/Details'
import Kitchen from './pages/Kitchen'
import Delivery from './pages/Delivery'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/login' element={<Login /> } />
        <Route path='/signup' element={<Signup /> } />
        <Route path='/' element={<Home /> } />
        <Route path='/meals' element={<Meals />} />
        <Route path="/details/:id" element={<Details />} />
        <Route path='/kitchen' element={<Kitchen />} />
        <Route path='delivery' element={<Delivery />} />

      </Routes>
    
    </>
  )
}

export default App