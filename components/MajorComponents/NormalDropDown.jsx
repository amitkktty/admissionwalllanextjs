import React from 'react'
import { IoIosCloseCircleOutline } from 'react-icons/io'

const NormalDropDown = ({object ,menuOpen,refEle}) => {
  return (
    <div ref={refEle} className='fixed px-3 md:top-[85px]  font-raleway text-white text-lg md:text-sm font-semibold  pt-2 rounded-lg top-0 md:right-0 w-full md:w-fit md:transform md:translate-x-[-50%] bg-[var(--active-color)] ' >
      <div className='flex justify-end'>
      <button className=" text-[white]   top-0 right-0  md:hidden text-5xl  " onClick={()=>menuOpen(false)} ><IoIosCloseCircleOutline/></button>
      </div>
      <span className='mt-10' >
      
      {
        object.map((item, index) => (
            <p key={index}  className={`py-2 px-3 whitespace-nowrap  mt-1 rounded-md last:mb-5 hover:bg-[white] bg-[#ffffff1c] hover:text-[var(--active-color)] cursor-pointer  transition-all duration-200 ease-in `}>{item}</p>
        ) )
      }
      </span>
    </div>
  )
}

export default NormalDropDown
