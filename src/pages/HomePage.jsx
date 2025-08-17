import React from 'react'
import Navbar from '../components/homepage/Navbar'
import Landing from '../components/homepage/Landing'
import AboutMe from '../components/homepage/AboutMe'
import Skills from '../components/homepage/Skills'
import Footer from '../components/homepage/Footer'
import Projects from '../components/homepage/Projects'

const HomePage = () => {
  return (
    <div className='w-full dark:bg-linear-to-r dark:from-zinc-950 dark:via-zinc-950 dark:to-[#151921] font-[poppins-regular] overflow-hidden'>
        <Navbar />
        <Landing />
        <AboutMe />
        <Skills />
        <Projects />

        <Footer />
    </div>
  )
}

export default HomePage