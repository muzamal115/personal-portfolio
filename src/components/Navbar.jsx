import React, { useContext, useEffect, useState } from 'react'
import menu_icon from '../assets/menu_icon.svg'
import cross_icon from '../assets/cross_icon.svg'
import sectionContext from '../context/sectionContext'

const Navbar = () => {
  const { isActive, setIsActive } = useContext(sectionContext);

  const [showMenu, setShowMenu] = useState(false);

  return (
    <nav className='fixed left-0 top-0 z-50 w-full'>
      <div className='bg-black text-white py-4'>
        <div className='flex justify-between items-center container mx-auto px-6 md:px-14 lg:px-20'>
          <div className="text-2xl font-bold">Muzammal</div>

          <div className="space-x-6 hidden md:inline">
            <a
              href="#home"
              onClick={() => setIsActive("home")}
              className='hover:text-gray-400 relative'
            >
              Home
              <span className={`${isActive === "home" ? 'block' : 'hidden'} absolute left-1/2 -translate-x-1/2 top-6 w-10 h-1 bg-gradient-to-r from-green-400 to-blue-500 rounded-full`}></span>
            </a>


            <a
             onClick={() => setIsActive("about")}
             href="#about" className='hover:text-gray-400 relative'>About me
             <span className={`${isActive === "about" ? 'block' : 'hidden'} absolute left-1/2 -translate-x-1/2 top-6 w-10 h-1 bg-gradient-to-r from-green-400 to-blue-500 rounded-full`}></span>
             </a>

            <a 
            onClick={() => setIsActive("services")}
            href="#services" className='hover:text-gray-400 relative'>Services
             <span className={`${isActive === "services" ? 'block' : 'hidden'} absolute left-1/2 -translate-x-1/2 top-6 w-10 h-1 bg-gradient-to-r from-green-400 to-blue-500 rounded-full`}></span>
             </a>


            <a
             onClick={() => setIsActive("projects")}
             href="#projects" className='hover:text-gray-400 relative'>
              Projects
               <span className={`${isActive === "projects" ? 'block' : 'hidden'} absolute left-1/2 -translate-x-1/2 top-6 w-10 h-1 bg-gradient-to-r from-green-400 to-blue-500 rounded-full`}></span>
              </a>


            <a 
            onClick={() => setIsActive("contact")}
            href="#contact" className='hover:text-gray-400 relative'>
              Contact
              <span className={`${isActive === "contact" ? 'block' : 'hidden'} absolute left-1/2 -translate-x-1/2 top-6 w-10 h-1 bg-gradient-to-r from-green-400 to-blue-500 rounded-full`}></span>
              </a>
          </div>

          <button className='bg-gradient-to-r from-green-500 to-blue-500 hidden md:flex text-white transform transition-transform duration-300 hover:scale-105 px-4 py-2 rounded-full cursor-pointer'>
            <a href="https://www.linkedin.com/in/muzammal-ghafoor-a38014375/" target="_blank">Connect Me</a>
          </button>
          <img onClick={() => setShowMenu(true)} className='md:hidden w-8 cursor-pointer' src={menu_icon} alt="" />
        </div>
      </div>

      {/* Mobile Menu */}

      <div className={`${showMenu ? 'translate-x-0' : 'translate-x-full'} md:hidden fixed top-0 right-0 z-50 transform transition-transform duration-500 ease-in-out w-1/2 h-screen bg-white text-black`}>
        <img onClick={() => setShowMenu(false)} src={cross_icon} className='absolute right-5 top-5 w-4 cursor-pointer' alt="" />

        <div className='flex flex-col items-center text-lg font-medium gap-5 mt-10'>
           <a
              href="#home"
              onClick={() => setIsActive("home")}
              className='hover:text-gray-400 relative'
            >
              Home
              <span className={`${isActive === "home" ? 'block' : 'hidden'} absolute left-1/2 -translate-x-1/2 top-7 w-10 h-1 bg-gradient-to-r from-green-400 to-blue-500 rounded-full`}></span>
            </a>


            <a
             onClick={() => setIsActive("about")}
             href="#about" className='hover:text-gray-400 relative'>About me
             <span className={`${isActive === "about" ? 'block' : 'hidden'} absolute left-1/2 -translate-x-1/2 top-7 w-10 h-1 bg-gradient-to-r from-green-400 to-blue-500 rounded-full`}></span>
             </a>

            <a 
            onClick={() => setIsActive("services")}
            href="#services" className='hover:text-gray-400 relative'>Services
             <span className={`${isActive === "services" ? 'block' : 'hidden'} absolute left-1/2 -translate-x-1/2 top-7 w-10 h-1 bg-gradient-to-r from-green-400 to-blue-500 rounded-full`}></span>
             </a>


            <a
             onClick={() => setIsActive("projects")}
             href="#projects" className='hover:text-gray-400 relative'>
              Projects
               <span className={`${isActive === "projects" ? 'block' : 'hidden'} absolute left-1/2 -translate-x-1/2 top-7 w-10 h-1 bg-gradient-to-r from-green-400 to-blue-500 rounded-full`}></span>
              </a>


            <a 
            onClick={() => setIsActive("contact")}
            href="#contact" className='hover:text-gray-400 relative'>
              Contact
              <span className={`${isActive === "contact" ? 'block' : 'hidden'} absolute left-1/2 -translate-x-1/2 top-7 w-10 h-1 bg-gradient-to-r from-green-400 to-blue-500 rounded-full`}></span>
              </a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar;
