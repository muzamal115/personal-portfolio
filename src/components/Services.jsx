
import React from 'react'
import { motion } from "motion/react"

const services = [
  {
    id: 1,
    title: "Frontend Development",
    des: "Building responsive and high-performance websites using React.js and modern tools.",
  },
  {
    id: 2,
    title: "React.js Development",
    des: "Creating dynamic web apps with reusable components, routing, and state management.",
  },
  {
    id: 3,
    title: "Tailwind CSS Styling",
    des: "Designing clean and fast UI layouts using utility-first Tailwind CSS framework.",
  },
  {
    id: 4,
    title: "UI/UX Design",
    des: "Designing intuitive user interfaces with a focus on user experience and aesthetics.",
  },
  {
    id: 5,
    title: "Responsive Design",
    des: "Ensuring websites look great and work smoothly across all screen sizes and devices.",
  },
  {
    id: 6,
    title: "Web App Cloning",
    des: "Cloning real-world apps like Spotify with full functionality using React and APIs.",
  },
];


const Services = () => {
  return (
    <div
 
    className='bg-black text-white py-20 ' id='services'>
        <motion.div 
        initial={{opacity:0,x:-200}}
      transition={{duration:1}}
      whileInView={{opacity:1,x:0}}
      viewport={{once:true}}
         className='container mx-auto px-8 md:px-14 lg:px-20 '>
           <h2 className='text-4xl font-bold text-center mb-12 relative '>Services
            <span className="absolute left-1/2 -translate-x-1/2 top-12 w-24 h-1.5 bg-gradient-to-r from-green-400 to-blue-500 rounded-full"></span> 
           </h2>
           <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {
              services.map((service)=>(
                <div key={service.id}
                className='bg-gray-800 px-6 pb-6 rounded-lg hover:shadow-lg transform transition-transform
                duration-300 hover:scale-105'
                >
                  <div className='text-right text-2xl font-bold text-transparent bg-clip-text 
                   bg-gradient-to-r from-green-600 to-blue-400'>{service.id}</div>
                  <h3 className='mt-2  text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r
                  from-green-600 to-blue-400'>{service.title}</h3>
                  <p className='mt-2 text-gray-300'>{service.des}</p>
                  <a href='#' className='mt-4 inline-block text-green-400 hover:text-blue-500'>Read More</a>

                </div>
              ))
            }

           </div>

        </motion.div>

    </div>

  )
}

export default Services