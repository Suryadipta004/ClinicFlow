import React, { useState } from 'react'
import {assets} from '../assets/assets_frontend/assets'
import { NavLink, useNavigate } from 'react-router-dom'
const Navbar = () => {
    const navigate = useNavigate();
    const [showMenu , setShowMenu] = useState(true);
    const [token , setToken] = useState(true);

  return (
    <div className='flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-300'>
      <img className='w-44 cursor-pointer' src={assets.logo} alt="Logo" />
      <ul className='hidden md:flex items-start gap-5 font-medium'>
        <NavLink to= {'/'}>
            <li className='py-1'>HOME</li><hr className='border-none outline-none h-0.5 bg-[#5f6FFF] w-3/5 m-auto hidden'/>
        </NavLink>
        <NavLink to= {'/doctors'}>
            <li className='py-1'>ALL DOCTORS</li><hr className='border-none outline-none h-0.5 bg-[#5f6FFF] w-3/5 m-auto hidden'/>
        </NavLink>
        <NavLink to={'/about'}>
            <li className='py-1'>ABOUT</li><hr className='border-none outline-none h-0.5 bg-[#5f6FFF] w-3/5 m-auto hidden'/>
        </NavLink>
        <NavLink to={'/contact'}>
            <li className='py-1'>CONTACT</li><hr className='border-none outline-none h-0.5 bg-[#5f6FFF] w-3/5 m-auto hidden'/>
        </NavLink>
      </ul>
      <div className='flex items-center gap-4'>
        {token
          ? <div className="relative group">
                <div className="flex items-center gap-1 cursor-pointer">
                    <img className="w-8 rounded-full" src={assets.profile_pic} alt="profile" />
                    <img className="w-2.5" src={assets.dropdown_icon} alt="dropdown" />
                </div>
                <div className="absolute right-0 mt-2 hidden group-hover:flex flex-col bg-white shadow-lg rounded-lg w-48 z-20">
                    <p onClick={() => navigate('/my-profile')} className="px-4 py-2 hover:bg-gray-100">My Profile</p>
                    <p onClick={() => navigate('/my-appointments')} className="px-4 py-2 hover:bg-gray-100">My Appointments</p>
                    <p onClick={() => setToken(false)} className="px-4 py-2 hover:bg-gray-100">Logout</p>
                </div>
            </div>
            : 
            <button onClick={()=> navigate('/login')} className='bg-[#5f6FFF] py-3 px-8 text-white rounded-2xl cursor-pointer hidden md:block'>Create Account</button>
        }
      </div>
        
    </div>
  )
}

export default Navbar