import React from 'react';
import {  NavLink } from 'react-router';
import logoImg from '../assets/logo.png'
const Nav = () => {
    return (
        <div className='w-11/12 mx-auto'>
        <div className="navbar bg-base-100 shadow-sm mt-8">
<div className="navbar-start">
<div className="dropdown">
  <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
  </div>
  <ul
    tabIndex={0}
    className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">

  <li className='font-muslish font-semibold text-lg text-[#0F0F0FB3]'><NavLink className={({ isActive})=>  isActive ? 'text-blue-500 font-bold':''}  to='/'
  >Home</NavLink></li>
  <li className='font-muslish font-semibold text-lg text-[#0F0F0FB3]'><NavLink className={({ isActive})=>  isActive ? 'text-blue-500 font-bold':''} to='/about'>My-Bookings</NavLink></li>
  <li className='font-muslish font-semibold text-lg text-[#0F0F0FB3]'><NavLink className={({ isActive})=>  isActive ? 'text-blue-500 font-bold':''} to='/blogs' >Blogs</NavLink></li>
  <li className='font-muslish font-semibold text-lg text-[#0F0F0FB3]' ><NavLink className={({ isActive})=>  isActive ? 'text-blue-500 font-bold':''} to='/contact'>Contact Us</NavLink></li>
  </ul>
</div>

<a className="text-xl text-[#0F0F0FCC] font-bold flex"> <img src={logoImg}/>
  Law.BD</a>
</div>
<div className="navbar-center hidden lg:flex">
<ul className="menu menu-horizontal px-1">
  <li className='font-muslish font-semibold text-lg text-[#0F0F0FB3]'><NavLink className={({ isActive})=>  isActive ? 'text-blue-500 font-bold':''}  to='/'
  >Home</NavLink></li>
  <li className='font-muslish font-semibold text-lg text-[#0F0F0FB3]'><NavLink className={({ isActive})=>  isActive ? 'text-blue-500 font-bold':''} to='/about'>My-Bookings</NavLink></li>
  <li className='font-muslish font-semibold text-lg text-[#0F0F0FB3]'><NavLink className={({ isActive})=>  isActive ? 'text-blue-500 font-bold':''} to='/blogs' >Blogs</NavLink></li>
  <li className='font-muslish font-semibold text-lg text-[#0F0F0FB3]' >
    <NavLink className={({ isActive})=>  isActive ? 'text-blue-500 font-bold':''} to='/contact'>Contact Us</NavLink></li>
</ul>
</div>
<div className="navbar-end">
<NavLink  className="btn font-muslish bg-[#0EA106] rounded-2xl text-[#FFFFFF]
text-lg">Contact Now</NavLink>
</div>
</div>
    </div>
    );
};

export default Nav;