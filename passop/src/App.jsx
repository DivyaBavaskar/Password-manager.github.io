import { useState } from 'react'
import Navbar from './components/Navbar'
import Manager from './components/Manager'
import Footer from './components/Footer'
import './App.css'

function App() {
  

  return (
    <>
    <Navbar/>
    <div className='min-h-[85vh] inset-0 -z-10 h-full w-full bg-black [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)]'>
    <Manager/>
    </div>
    
    <Footer/>
    
    <div>  </div>
      
    </>
  )
}

export default App
