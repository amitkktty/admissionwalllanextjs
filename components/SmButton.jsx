import React from 'react'

const SmButton = ({object}) => {
  return (
    <button className='py-1 h-8 text-nowrap border  px-5 rounded-full text-sm font-semibold hover:bg-[var(--active-color)] text-[var(--active-color)] hover:text-white  transition-all duration-300 ease-linear  bg-[var(--lighter-bg-color)]'>
      {object}
    </button>
  )
}

export default SmButton
