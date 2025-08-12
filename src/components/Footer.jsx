
import React from 'react'
import { FaFacebook,FaLinkedin, FaGithub } from "react-icons/fa";
const Footer = () => {
  return (
    <footer className='bg-black text-white py-20  ' >
    <div className='container text-center md:text-left mx-auto px-8 md:px-14 lg:px-20 '>
  <div className="flex sapce-x-12 items-center gap-8 mb-3 flex-col md:flex-row">
    <div className="flex-1">
        <h3 className='text-2xl font-bold mb-2'>Muzammal Ghafoor</h3>
        <p className='text-gray-400 '>Frontend Web Developer and UI/UX Designer , specializing in react.js and Tailwind css</p>
    </div>



    <div className="flex-1 w-full">
        <form action="" className='flex items-center'>
            <input type="emai" placeholder='Enter your Email'
            className=' w-full outline-none border border-gray-600 p-2 rounded-l-lg' />
             <button type='submit' className='bg-gradient-to-r from-green-500 to-blue-500     text-white
            transform transition:transform duration-300 hover:scale-105 px-4 py-2 rounded-r-lg cursor-pointer'>Subscribe</button>
        </form>
    </div>

  </div>
  <div className='border-t border-gray-600 flex flex-col justify-between items-center md:flex-row pt-5 gap-6 md:gap-0'>
    
        <p className='text-gray-400'>&copy; {new Date().getFullYear()} Muzammal Ghafoor, All rights reserved.</p>
    
    <div className='flex gap-4 '> 
        <a href="" className='text-gray-400 hover:text-white'>
            <FaFacebook/>
        </a>

         <a href="https://www.linkedin.com/in/muzammal-ghafoor-a38014375/" target='_blank' className='text-gray-400 hover:text-white' >
            <FaLinkedin/>
        </a>
         <a href="https://github.com/muzamal115 " target='_blank' className='text-gray-400 hover:text-white'>
            <FaGithub/>
        </a>
    </div>

    <div className='flex gap-4'>
        <a href="https://www.freeprivacypolicy.com/live/ca6874f5-0c36-4597-87c3-5e7576a31131" target='_blank' className='text-gray-400 hover:text-white'>
            Privacy
        </a>

         <a href="https://www.freeprivacypolicy.com/live/ca6874f5-0c36-4597-87c3-5e7576a31131" target='_blank' className='text-gray-400 hover:text-white'>
            Terms of Services
        </a>
    </div>

  </div>
       
        </div>
    </footer>
  )
}

export default Footer