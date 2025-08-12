
import React from 'react'
import hero_img from '../assets/hero_img.png'
import resume from '../assets/resume.pdf'
import { motion } from "motion/react"

const Hero = () => {
  return (
  
    <motion.div
      initial={{opacity:0,y:-50}}
      transition={{duration:1.5}}
      whileInView={{opacity:1,y:0}}
      viewport={{once:true}}
     className='bg-black text-white py-16 text-center px-4 md:mt-5 ' id='home'>
    
   <img src={hero_img}  alt="" 
     className='object-cover mx-auto rounded-full mb-8  mt-5 w-48 h-48  transform transition-transform duration-300 hover:scale-110'
   />
   <h1 className='text-4xl font-bold  max-w-3xl mx-auto'>
    <span className='text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500  '> I'm Muzammal Ghafoor </span> 
    – Frontend Developer & UI/UX Designer

</h1>
<p  className='mt-6 text-lg text-gray-300 max-w-[350px]   mx-auto leading-5'>
   I design and develop modern, responsive web applications using React.js, Tailwind CSS, and UI/UX principles.
    </p>
<div className='mt-10 space-x-4'>
     <button className='bg-gradient-to-r from-green-500 to-blue-500 text-white transform transition-transform duration-300 hover:scale-105 px-4 py-2 rounded-full cursor-pointer'>
    <a href="https://www.linkedin.com/in/muzammal-ghafoor-a38014375/" target="_blank" rel="noopener noreferrer">Contact With Me</a>
  </button>
  <button className='bg-gradient-to-r from-pink-500 to-yellow-500 text-white transform transition-transform duration-300 hover:scale-105 px-4 py-2 rounded-full cursor-pointer'>
    <a href={resume} target='_blank' rel="noopener noreferrer">Resume</a>
  </button>
              
</div>
</motion.div>
    
  )
}

export default Hero;