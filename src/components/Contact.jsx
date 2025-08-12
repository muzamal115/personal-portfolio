import React from 'react'
import { FaEnvelope,FaMapMarkerAlt , FaPhone  } from "react-icons/fa";
import { toast } from 'react-toastify';
import { motion } from "motion/react"
const Contact = () => {

    const [result, setResult] = React.useState("");
         
    const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "29bf6f37-011c-4181-9df0-e86df6417d8b");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
         setResult("");
        toast.success("Form Submitted Successfully")
     
      event.target.reset();
    } else {
         console.log("Error", data);
         toast.error(data.message)
     
     
      
      setResult("");
    }
  };

  return (
     <motion.div
      initial={{opacity:0,x:-200}}
      transition={{duration:1}}
      whileInView={{opacity:1,x:0}}
      viewport={{once:true}}
      className='bg-black text-white py-20' id='contact'>
            <div className='container mx-auto px-8 md:px-14 lg:px-20 '>
                <h2 className='text-4xl font-bold text-center mb-12  md:space-x-12 relative'>Contact Me
                      <span className="absolute left-1/2 -translate-x-1/2 top-12 w-32 h-1.5 bg-gradient-to-r from-green-400 to-blue-500 rounded-full"></span> 
                </h2>
                <div className='flex flex-col md:flex-row items-center md:space-x-12'>
                   
                    <div className='flex-1  mb-8 md:mb-0 '>
                        <h3 className='text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 mb-4'>Let's Talk</h3>
                    <p className='text-lg '>
                   Get in touch with me for any queries or collaborations.
                    </p>
                    <div className='mb-4 mt-8'>
                        <FaEnvelope className='text-green-400 inline-block mr-2'/>
                        <a href="mailto:muzammalghafoor04@gamil.com">muzammalghafoor04@gmail.com</a>
                    </div>

                    <div className='mb-4 '>
                        < FaPhone className='text-green-400 inline-block mr-2'/>
                        <span>03017860115</span>
                    </div>

                    <div className='mb-4 '>
                        <FaMapMarkerAlt className='text-green-400 inline-block mr-2'/>
                        <span>City Arifwala, District Pakpattan</span>
                    </div>
                
               
    
                    </div>

                     <div className='flex-1 p-2 w-full'>
                    <form onSubmit={onSubmit} className='space-y-4  ' action="">
                        <div>
                            <label htmlFor="name" className='block mb-2'>Your Name</label>
                            <input name='name' type="text" className='w-full rounded-lg bg-gray-800 border border-gray-600 outline-none p-2 ' placeholder='Enter Your Name'/>
                        </div>
                        
                         <div>
                            <label htmlFor="email" className='block mb-2'>Email</label>
                            <input name='email' type="email" className='w-full rounded-lg bg-gray-800 border border-gray-600 outline-none p-2 ' placeholder='Enter Your Email'/>
                        </div>

                         <div>
                            <label htmlFor="message" className='block mb-2'>Message</label>
                            <textarea name='message' type="text" className='w-full rounded-lg bg-gray-800 border border-gray-600 outline-none p-2 ' placeholder='Eneter Your Message' rows={5}/>
                        </div>
                        <div className='w-full text-right'>

                         <button  className='bg-gradient-to-r from-green-500 to-blue-500  text-white
            transform transition:transform duration-300 hover:scale-105 px-8 py-2  rounded-full cursor-pointer  ' >
                
                {result?result:'Send'}</button>
                </div>
                    </form>
                    
                </div>
                </div>
            </div>
        </motion.div>
  )
}

export default Contact;