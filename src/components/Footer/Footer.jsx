import React from 'react'
import creditcards from "../../assets/creditcards.webp"
import { FaFacebook, FaGoogle, FaInstagram, FaPhone, FaTelegram } from 'react-icons/fa'
import {FaMapLocation } from "react-icons/fa6"

const Footer = () => {
  return (
    <footer className='bg-brandDark pt-12 pb-8 text-white font-varela'>
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
               {/*Company details section */}
               <div className='space-y-6'>
                <h1 className='text-3xl font-bold uppercase'>About</h1>
                <p className='text-sm max-w-[300px]'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum ea ratione quidem libero, praesentium ab atque? Quidem maxime, numquam dolores</p>
                <div>
                    <p className='flex items-center gap-2'>
                        <FaPhone/>
                        +91 (123) 456-8790
                    </p>
                    <p className='flex items-center gap-2 mt-2'>
                        <FaMapLocation/>
                        Bhubneswar, Odisha
                    </p>
                </div>
               </div>
               {/*Footer links section */}
               <div className='space-y-6 '>
                <h1 className='text-2xl font-bold'>Quick Links</h1>
                <div className='grid grid-cols-2 sm:grid-cols-2'>
                <div>
                    <ul className='space-y-6'>
                        <li>Home</li>
                        <li>About</li>
                        <li>Contact Us</li>
                        <li>Privay Policy</li>
                    </ul>
                </div>
                <div>
                    <ul className='space-y-6'>
                        <li>Home</li>
                        <li>About</li>
                        <li>Contact Us</li>
                        <li>Privacy Policy</li>
                    </ul>
                </div>
                </div>  
               </div>
               {/*Social links section */}
               <div className='space-y-6'>
                <h1 className='text-3xl font-bold'>Follow Us</h1>
                <div className='grid grid-cols-4 '>
                    <FaFacebook className='text-3xl cursor-pointer hover:scale-105 duration-300'/>
                    <FaInstagram  className='text-3xl cursor-pointer hover:scale-105 duration-300'/>
                    <FaTelegram  className='text-3xl cursor-pointer hover:scale-105 duration-300'/>
                    <FaGoogle  className='text-3xl cursor-pointer hover:scale-105 duration-300'/>
                </div>
                <div className='space-y-2'>
                    <p className=''>Payment Methods</p>
                    <img src={creditcards} alt='' className='w-[80%]'/>
                </div>
               </div>
               </div>
                  {/*Copyright section */}
                  <p className=' text-white text-center mt-8 border-t-2 pt-8'>© 2024. All Rights Reserved || Jersy Stories</p>                 
    </div>
 </footer>
  )
}

export default Footer
