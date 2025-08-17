import React from 'react'
import profilePic from '../../assets/images/profile-pic.png'

import ProfileLinks from './ProfileLinks';


const Landing = () => {
  return (
    <div className='w-full h-screen flex font-[poppins]'>
      <div className='relative landing-left w-1/2 h-full'>
        <img src={profilePic} className='absolute bottom-0 left-40 w-[70%]' alt="" />

      </div>

      <div className='landing-right w-1/2 h-full dark:text-white flex flex-col justify-center pl-5'>
        <h2 className='mt-10 tracking-wider text-sm text-[#F5BC8A] font-[poppins-regular]'>
          HELLO, I'M
        </h2>
        <h1 className='text-8xl font-bold font-[cormorant] tracking-tight'>
          Amit Jatav
        </h1>
        <h2 className='mt-3 text-2xl text-zinc-100 tracking-wider font-[poppins-regular]'>
          FULL STACK ENTHUSIAST
        </h2>

        <ProfileLinks />

      </div>

    </div>
  )
}

export default Landing