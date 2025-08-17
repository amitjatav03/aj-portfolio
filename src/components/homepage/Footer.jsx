import React from 'react'
import ShadowHeading from './ShadowHeading'
import Btn from './Btn'
import ProfileLinks from './ProfileLinks'

const Footer = () => {
  return (
    <div className='w-full h-screen flex flex-col dark:bg-linear-to-l dark:from-zinc-950 dark:via-zinc-950 dark:to-[#151921] shadow-2xl shadow-gray-900'>
        <div className='w-full h-[90%] flex'>
            <div className="footer-left -[#09090B] w-2/5 h-full flex flex-col justify-center pl-24 gap-5">  
                <h1 className='font-[barlo-bold] text-5xl font-bold text-zinc-200'>
                    Let's Connect
                </h1>
                <div className='font-[barlo-light] text-xs text-zinc-100'>
                    <p className='tracking-widest'><span className='font-bold text-white'>Email:</span> jatavamit0311@gmail.com</p>
                    <p className='tracking-widest'><span className='font-bold text-white'>Location:</span> Bhopal, Madhya Pradesh</p>
                    <p className='tracking-widest'><span className='font-bold text-white'>Phone:</span> (+91) 6263 336 568</p>
                </div>
                <ProfileLinks />
            </div>

            <div className="footer-right w-3/5 h-full flex flex-col justify-center gap-10">
                <ShadowHeading shadowtxt={"contact."} maintxt={"Contact Us"} />
                <form className='font-[barlo-light] px-20 flex flex-col gap-6 items-center'>
                    <input type="text" placeholder='Your Name...' className='text-xs text-zinc-200 w-full border-b-1 border-zinc-700 outline-none pb-2' />
                    <input type="email" placeholder='Email Address...' className='text-xs text-zinc-200 w-full border-b-1 border-zinc-700 outline-none pb-2' />
                    <input type="text" placeholder='Subject...' className='text-xs text-zinc-200 w-full border-b-1 border-zinc-700 outline-none pb-2' />
                    <textarea type="text" placeholder='Your Message...' className='text-xs h-20 text-zinc-200 w-full border-b-1 border-zinc-700 outline-none pb-2 mb-3' />
                    <Btn>
                        Send Message
                    </Btn>
                </form>
            </div>

        </div>
        <div className='footer-btm w-full h-[10%] bg-[#080a0d] flex justify-center items-center'>
            <p className='text-xs text-zinc-400'>&copy; Copyright All Rights Reserved</p>
        </div>
    </div>
  )
}

export default Footer