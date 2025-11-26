import React, { useEffect } from "react";
import { assets } from "../assets/assets";
import { useState } from "react";

const Navbar = () => {

    const [showMobileMenu, setShowMobileMenu] = useState(false)

    useEffect(()=>{
        if(showMobileMenu){
            document.body.style.overflow = 'hidden'
        }
        else{
            document.body.style.overflow = 'auto'
        }
        return ()=>{
            document.body.style.overflow = 'auto'
        }
    })

  return (
    <div className="absolute top-0 left-0 w-full z-10">
      <div className="container mx-auto flex justify-between items-center px-6 py-8 md:px-2 lg:px-6 bg-transparent">
        <img src={assets.logo} alt="" />
        <ul className="hidden md:flex gap-7 text-white">
          <a href="#Header" className="hover:text-gray-400 cursor-pointer">
            Home
          </a>
          <a href="#About" className="hover:text-gray-400 cursor-pointer">
            About
          </a>
          <a href="#Projects" className="hover:text-gray-400 cursor-pointer">
            Projects
          </a>
          <a href="#Testimonials" className="hover:text-gray-400 cursor-pointer">
            Testimonials
          </a>
        </ul>
        <button className="hidden md:block bg-white px-8 py-2 rounded-full cursor-pointer">
          Sign up
        </button>
        <img src={assets.menu_icon} 
            onClick={()=> setShowMobileMenu(true)}
        className="md:hidden w-7 cursor-pointer" />
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden ${showMobileMenu ? 'fixed w-full': 'hidden'} right-0 top-0 bottom-0 overflow-hidden bg-white transtion-all`}>
        <div className='flex justify-end p-6'>
            <img onClick={()=> setShowMobileMenu(false)} className='w-6 cursor-pointer' src={assets.cross_icon} alt="" />
        </div>
        <ul className='flex flex-col gap-2 items-center mt-5 px-5 text-lg font-medium'>
          <a  onClick={()=> setShowMobileMenu(false)} className='px-4 py-2 rounded-full inline-block' href="#Header">Home</a>
          <a onClick={()=> setShowMobileMenu(false)} className='px-4 py-2 rounded-full inline-block' href="#About">About</a>
          <a onClick={()=> setShowMobileMenu(false)} className='px-4 py-2 rounded-full inline-block' href="#Projects">Projects</a>
          <a onClick={()=> setShowMobileMenu(false)} className='px-4 py-2 rounded-full inline-block' href="#Testimonials">Testimonials</a>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
