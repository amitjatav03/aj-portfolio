import React from 'react'
import { AiFillInstagram } from "react-icons/ai";
import { Link } from 'react-router-dom';
import { TbBrandGithubFilled } from 'react-icons/tb';
import { FaLinkedinIn } from 'react-icons/fa6';
import { SiLeetcode } from 'react-icons/si';
import { IoLogoYoutube } from 'react-icons/io';

const ProfileLinks = () => {
  return (
    <div className='mt-7 flex gap-4'>
        <div className='bg-[#13161D] w-fit p-[0.85rem] flex justify-center items-center rounded-full'>
            <Link >
            <TbBrandGithubFilled size={20} color='white' />
            </Link>
        </div>
        <div className='bg-[#13161D] w-fit p-[0.85rem] flex justify-center items-center rounded-full'>
            <Link >
            <FaLinkedinIn size={20} color='white' />
            </Link>
        </div>
        <div className='bg-[#13161D] w-fit p-[0.85rem] flex justify-center items-center rounded-full'>
            <Link >
            <SiLeetcode size={20} color='white' />
            </Link>
        </div>
        <div className='bg-[#13161D] #111128 w-fit p-[0.85rem] flex justify-center items-center rounded-full'>
            <Link >
            <IoLogoYoutube size={20} color='white' />
            </Link>
        </div>
    </div>
  )
}

export default ProfileLinks