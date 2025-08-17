import React from 'react'
import ShadowHeading from './ShadowHeading'
import Btn from './Btn'

const AboutMe = () => {
  return (
    <div className='dark:text-white w-full h-screen bg-zinc-950 px-15 flex'>
        <div className="about-left w-1/2 h-full flex flex-col justify-center items-center gap-10">
            <ShadowHeading shadowtxt={"about me."} maintxt={"about me"} />

            <div className='flex flex-col gap-4'>
                <h2 className='pl-15 text-[1.6rem] font-bold text-white'>
                    Transforming ideas into polished, world-class web applications.
                </h2>
                <p className='text-[.8rem] pl-15 text-zinc-400 leading-[1.4rem] '>
                    I'm Amit Jatav, an aspiring Full-Stack MERN Developer with strong DSA skills, proficiency in Java & Python, and hands-on SQL experience. I build sleek, high-performance web apps that blend robust backends with engaging frontends, turning ideas into seamless digital experiences.
                </p>
            </div>

            <Btn>
                Download Resume
            </Btn>
        </div>

        <div className="about-right w-1/2 h-full font-[barlo-regular] full flex flex-col justify-center text-white px-15 gap-10">
            <div className='flex flex-col gap-3'>
                <h2 className='uppercase text-xs tracking-widest text-zinc-100'>
                    Full-Stack Development (MERN)
                </h2>
                <div className='relative h-2 w-full bg-zinc-800'>
                    <div className='absolute left-0 h-full bg-blue-300 w-[70%]'></div>
                </div>
            </div>
            <div className='flex flex-col gap-3'>
                <h2 className='uppercase text-xs tracking-widest text-zinc-100'>
                    Algorithmic Problem Solving (Java & DSA)
                </h2>
                <div className='relative h-2 w-full bg-zinc-800'>
                    <div className='absolute left-0 h-full bg-blue-300 w-[70%]'></div>
                </div>
            </div>
            <div className='flex flex-col gap-3'>
                <h2 className='uppercase text-xs tracking-widest text-zinc-100'>
                    Python & Machine Learning
                </h2>
                <div className='relative h-2 w-full bg-zinc-800'>
                    <div className='absolute left-0 h-full bg-blue-300 w-[60%]'></div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default AboutMe