
import React, { useContext } from 'react'
import profile_pic from '../assets/profile_pic.png'

import { motion } from "motion/react"
const About = () => {
  
  return (
    <div
    className='bg-black text-white py-20' id='about'>
        <motion.div
        initial={{opacity:0,x:100}}
      transition={{duration:1,ease: "easeOut"}}
      whileInView={{opacity:1,x:0}}
      viewport={{once:true}}
         className='container mx-auto px-8 md:px-14 lg:px-20 '>
            <h2 className='text-4xl font-bold text-center mb-12  md:space-x-12 relative '> About Me
                          <span className="absolute left-1/2 -translate-x-1/2 top-12 w-32 h-1.5 bg-gradient-to-r from-green-400 to-blue-500 rounded-full"></span>   </h2>
            <div className='flex flex-col md:flex-row items-center md:space-x-12'>
                <img src={profile_pic} alt=""  className='w-96   object-cover mb-8 md:mb-0'/>
                <div className='flex-1 '>
                <p className='text-lg mb-8'>
                I’m a Frontend Developer and UI/UX Designer, passionate about building clean and responsive web interfaces.
                I use React.js, Tailwind CSS, and modern design principles to create smooth and user-friendly experiences From idea to execution.
                </p>
                <div className='space-y-6'>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 ">
                    <label htmlFor="reactjs" className='w-2/12 text-lg'>React.js</label>
                    <div className="w-full bg-gray-800 rounded-full h-2.5">
                  <div className="bg-gradient-to-r from-green-400 to-blue-500 h-2.5 rounded-full transform transition-transform duration-300 hover:scale-105 w-11/12">
                  </div>
                    </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
                    <label htmlFor="tailwindcss" className=' sm:w-2/12 '>Tailwind CSS</label>
                    <div className="w-full bg-gray-800 rounded-full h-2.5">
                  <div className="bg-gradient-to-r from-green-400 to-blue-500 h-2.5 rounded-full transform transition-transform duration-300 hover:scale-105 w-[85%]">
                  </div>
                    </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
                    <label htmlFor="ui/uxDesign" className=' sm:w-2/12 '>UI/UX Design</label>
                    <div className="w-full bg-gray-800 rounded-full h-2.5">
                  <div className="bg-gradient-to-r from-green-400 to-blue-500 h-2.5 rounded-full transform transition-transform duration-300 hover:scale-105 w-[80%]">
                  </div>
                    </div>
                    </div>

                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
                    <label htmlFor="ui/uxDesign" className=' sm:w-2/12 '>JavaScript (ES6) </label>
                    <div className="w-full bg-gray-800 rounded-full h-2.5">
                  <div className="bg-gradient-to-r from-green-400 to-blue-500 h-2.5 rounded-full transform transition-transform duration-300 hover:scale-105 w-[80%]">
                  </div>
                    </div>
                    </div>

                    

               <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
                    <label htmlFor="ui/uxDesign" className=' sm:w-2/12 '>HTML & CSS </label>
                    <div className="w-full bg-gray-800 rounded-full h-2.5">
                  <div className="bg-gradient-to-r from-green-400 to-blue-500 h-2.5 rounded-full transform transition-transform duration-300 hover:scale-105 w-[90%]">
                  </div>
                    </div>
                    </div>

                </div>

    <div className="mt-8 text-center flex flex-col md:flex-row justify-between items-center gap-5 md:gap-0 ">

      <div>
        <h3 className=' text-2xl text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 font-bold'>
          3+
        </h3>
        <p>Years Experience</p>
      </div>

<div>
        <h3 className=' text-2xl text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 font-bold'>
          30+
        </h3>
        <p>Project Completed</p>
      </div>

      
<div>
        <h3 className=' text-2xl text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 font-bold'>
          10+
        </h3>
        <p className='  '> UI Layouts</p>
      </div>

    </div>

                </div>
            </div>
        </motion.div>
    </div>
  )
}

export default About