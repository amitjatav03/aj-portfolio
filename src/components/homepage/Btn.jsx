import React from 'react'

const Btn = ({children}) => {
  return (
    <button className='font-[barlo-light] text-xs uppercase bg-linear-to-r tracking-widest dark:from-[#13161D] text-zinc-200 px-5 py-2 cursor-pointer w-fit'>
        {children}
    </button>
  )
}

export default Btn