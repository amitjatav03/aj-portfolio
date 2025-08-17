import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='absolute w-full h-14 dark:bg-linear-to-r dark:from-zinc-950 dark:to-zinc-900 text-white flex items-center px-20 justify-between'>
      <h1 className='font-[barlo] text -2xl font-bold tracking-wider uppercase'>Portfolio</h1>

      <div className='font-[poppins-regular] flex gap-14'>
        <Link className='text-xs'>Home</Link>
        <Link className='text-xs'>About</Link>
        <Link className='text-xs'>Skills</Link>
        <Link className='text-xs'>Projects</Link>
        <Link className='text-xs'>Blog</Link>
        <Link className='text-xs'>Contact</Link>
      </div>

    </div>
  )
}

export default Navbar