
import React, { useState } from 'react'
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Contact from './components/Contact';
 import { ToastContainer, toast } from 'react-toastify';
import Footer from './components/Footer';
import sectionContext from './context/sectionContext'


const App = () => {
  const[isActive,setIsActive]=useState('')
 
 
 
  return (
   
    
    <sectionContext.Provider value={{isActive,setIsActive}}>
    
      
    <div className='bg-black overflow-x-hidden'>
      <ToastContainer />
    <Navbar/>
    <Hero/>
   <About/>
   <Services/>
   <Projects/>
   <Contact/>
   <Footer/>
      </div>
      </sectionContext.Provider>
      
  )
}

export default App;