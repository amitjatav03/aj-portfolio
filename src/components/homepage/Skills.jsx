import React from 'react'
import ShadowHeading from './ShadowHeading'
import {motion} from 'motion/react'
import MotionSkill from './MotionSkill'

const Skills = () => {
  return (
    <div className='w-full h-screen bg-zinc-950 text-white'>
        <ShadowHeading shadowtxt={"things i'm good at"} maintxt={"things i'm good at"} />
        <div className='w-full h-full bg-zinc-950'>
            <MotionSkill imgsrc={"https://icon.icepanel.io/Technology/svg/Node.js.svg"} />   
            <MotionSkill imgsrc={"https://icon.icepanel.io/Technology/svg/Tailwind-CSS.svg"} />   
            <MotionSkill imgsrc={"https://icon.icepanel.io/Technology/svg/MySQL.svg"} />   
            <MotionSkill imgsrc={"https://icon.icepanel.io/Technology/svg/HTML5.svg"} />   
            <MotionSkill imgsrc={"https://icon.icepanel.io/Technology/svg/CSS3.svg"} />   
            <MotionSkill imgsrc={"https://icon.icepanel.io/Technology/svg/Java.svg"} />   
            <MotionSkill imgsrc={"https://icon.icepanel.io/Technology/svg/Python.svg"} />   
            <MotionSkill imgsrc={"https://icon.icepanel.io/Technology/svg/MongoDB.svg"} />        
            <MotionSkill imgsrc={"https://icon.icepanel.io/Technology/svg/Git.svg"} />   
            <MotionSkill imgsrc={"https://icon.icepanel.io/Technology/svg/JavaScript.svg"} />     
            <MotionSkill imgsrc={"https://icon.icepanel.io/Technology/svg/React.svg"} />     
            <MotionSkill imgsrc={"https://icon.icepanel.io/Technology/svg/Postman.svg"} />     
            <MotionSkill imgsrc={"https://icon.icepanel.io/Technology/svg/NumPy.svg"} />     
            <MotionSkill imgsrc={"https://icon.icepanel.io/Technology/svg/Visual-Studio-Code-%28VS-Code%29.svg"} />     
            <MotionSkill imgsrc={"https://icon.icepanel.io/Technology/png-shadow-512/Jupyter.png"} />     
            <MotionSkill imgsrc={"https://cdn.iconscout.com/icon/free/png-512/free-leetcode-3772786-3146919.png?f=webp&w=512"} />     
        </div>
    </div>
  )
}

export default Skills