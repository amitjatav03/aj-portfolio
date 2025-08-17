import React from 'react'

const ShadowHeading = (props) => {
  return (
    <div className='flex flex-col items-center'>
        <h1 className='text-7xl font-bold font-[poppins] text-zinc-950 cyan-stroke'>
            {props.shadowtxt}
        </h1>
        <h1 className='font-[barlo-bold] -mt-10 tracking-wider uppercase text-6xl font-bold text-[var(--head-color)]'>
            {props.maintxt}
        </h1>
    </div>
  )
}

export default ShadowHeading