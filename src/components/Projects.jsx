
import React from 'react'
import real_estate from '../assets/real_estate.png'
import spotify_clone from '../assets/spotify_clone.png'
import weather_App from '../assets/weather_App.png'
import Todo_App from '../assets/Todo_App.png'
import Password_generator from '../assets/Password_generator.png'
import { motion } from "motion/react"

const projects = [
  {
    id: 1,
    title: "Real Estate UI",
    image: real_estate,
    description: "A responsive real estate website UI built with React and Tailwind CSS to showcase property listings.",
    tools: ["React", "Tailwind CSS"],
    github: "https://github.com/muzamal115/real-estate",
    live: "https://muzamal115.github.io/real-estate/",
  },
  {
    id: 2,
    title: "Spotify Clone",
    image: spotify_clone,
    description: "A fully working music streaming web app with audio playback, routing, and global state management using React.",
    tools: ["React", "Tailwind", "Context API"],
    github: "https://github.com/muzamal115/spotify-clone",
    live: " https://muzamal115.github.io/spotify-clone/",
  },
  {
    id: 3,
    title: "Weather App",
    image: weather_App,
    description: "Fetches real-time weather data from OpenWeather API and displays temperature, humidity, and condition icons.",
    tools: ["React", "API", "Tailwind"],
    github: "https://github.com/muzamal115/weather-app",
    live: " https://muzamal115.github.io/weather-app/",
  },
  {
    id: 4,
    title: "To-Do App",
    image: Todo_App,
    description: "A simple and clean task manager where users can add, delete, and mark tasks as completed using local storage. ",
    tools: ["React", "Tailwind", "Hooks"],
    github: "https://github.com/muzamal115/To-do-App",
    live: " https://muzamal115.github.io/To-do-App/",
  },
  {
    id: 5,
    title: "Password Generator",
    image: Password_generator,
    description: "A tool to generate strong, random passwords with copy functionality and customizable settings.",
    tools: ["React", "Tailwind", "Clipboard API"],
    github: "https://github.com/muzamal115/strong-password-generator",
    live: " https://muzamal115.github.io/strong-password-generator/",
  },

];


const Projects = () => {
  return (
    <motion.div
      initial={{opacity:0,x:200}}
      transition={{duration:1}}
      whileInView={{opacity:1,x:0}}
      viewport={{once:true}}
     className='bg-black text-white py-20 ' id='projects'>
        <div 
      
         className='container mx-auto px-8 md:px-14 lg:px-20 '>
           <h2 
           
           className='text-4xl font-bold text-center mb-12 relative '>MY Projects
              <span className="absolute left-1/2 -translate-x-1/2 top-12 w-32 h-1.5 bg-gradient-to-r from-green-400 to-blue-500 rounded-full"></span> 
           </h2>
           <div  
          
           className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 '>
            {
                projects.map((project,index)=>(
                    <div key={index}
                    className='bg-gray-800 p-6 rounded-lg hover:shadow-lg transform transition-transform
                    duration-300 hover:scale-105 '
                    >
                  <img src={project.image} alt="" className='w-full h-48 object-cover rounded-lg mb-4 '  />
                  <h3 className='text-2xl font-bold mb-4'>{project.title}</h3>
                  <div className='flex gap-2 flex-wrap mb-4'>
                      {project.tools.map((tool,index)=>(
                        <span className='bg-white  text-gray-800 font-light py-1 px-4 rounded-full' key={index}>{tool}</span>
                      ))}
                  </div>
                  <p className='mb-4'>{project.description}</p>
                  <div className='flex flex-wrap gap-3'>
                  <a href={project.github} target='_blank' className=' inline-block bg-gradient-to-r from-green-400 to-blue-500  text-white
                transform transition:transform duration-300 hover:scale-105 px-4 py-2 rounded-full cursor-pointer'>Github</a>

                 <a href={project.live} target='_blank' className=' inline-block bg-gradient-to-r from-green-400 to-blue-500  text-white
                transform transition:transform duration-300 hover:scale-105 px-4 py-2 rounded-full cursor-pointer'>Live Preview</a>
                </div>
                  
                  

                    </div>
                ))
            }
            </div>
            </div>
            </motion.div>
  )
}

export default Projects