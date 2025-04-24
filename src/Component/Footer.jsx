import React from 'react';
import { FaFacebook,FaInstagram,FaLinkedin } from "react-icons/fa";
import logoImg from '../assets/logo.png'
const Footer = () => {
    return (
       <div>
          <footer className=" bg-[#0F0F0F] footer footer-horizontal footer-center text-base-content rounded p-10 ">
          
          <div className='flex'>
          <img src={logoImg} alt="" />
          <h2 className="text-xl text-[#FFFF] font-bold">
            Law.BD</h2>
          </div>
        
          <nav className="grid grid-flow-col gap-4">
            <a className="link link-hover text-[#FFFFFFB3] font-medium text-lg">Home</a>
            <a className="link link-hover text-[#FFFFFFB3] font-medium text-lg">My-Bookings</a>
            <a className="link link-hover text-[#FFFFFFB3] font-medium text-lg">Blogs</a>
            <a className="link link-hover text-[#FFFFFFB3] font-medium text-lg">Contact Us</a>
          </nav>
          <nav> 
            <div className="grid grid-flow-col gap-4">
              <a href='https://www.facebook.com/share/165R4Zr8TL/ '>
                
    <FaFacebook className='text-blue-700' 
    size={30}/>
                
              </a>

              <a href='https://www.facebook.com/share/1C1soTKAwH/'>
              <FaInstagram className='text-blue-700' 
                size={30}/>
                
              </a>

              <a href='https://www.linkedin.com/in/amena-akter-0736b52b5/'>
              <FaLinkedin className='text-blue-700' 
             size={30}/>
              </a>
            </div>
          </nav>
          <aside>
            <p className='text-[#FFFF] '>Copyright By © #Meem# -2025</p>
          </aside>
        </footer>
       </div>
    );
};

export default Footer;