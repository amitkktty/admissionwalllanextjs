import React from 'react'
import { MdBorderColor } from 'react-icons/md'

const OurExpertCard = ({object}) => {

  return (
    <div className=' rounded-md hover:shadow-md overflow-hidden group' >
        <img loading="lazy" src={object.img} alt={object.name} className=' h-[200px] w-full object-fill mix-blend-color-burn ' />
        <div className=' text-center flex flex-col items-center bg-[var(--lighter-bg-color)] py-1 px-3 '>
            <p className='text-[var(--active-color)] text-lg'>{object.name}</p>
            <p className='text-xs'>Senior Counsellor | {object.experience}+ Years Of Experience</p>
            <button className=' bg-[var(--active-color)] md:hidden flex group-hover:flex mt-1 mb-3 rounded-md hover:shadow-md hover:shadow-[var(--active-color)] text-white py-1 px-3 text-sm  items-center gap-1'>Book appoiment <MdBorderColor /></button>
        </div>
    </div>
  )
}

export default OurExpertCard