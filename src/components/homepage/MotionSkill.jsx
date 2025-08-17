import React from 'react'
import {motion} from 'motion/react'

const MotionSkill = ({imgsrc}) => {
  return (
    <motion.img 
        src={imgsrc}
        className='w-25 absolute cursor-pointer'
        drag
        dragConstraints={{
            top:100,
            bottom:300,
            left: 100,
            right: 1000
        }}
    />  
  )
}

export default MotionSkill