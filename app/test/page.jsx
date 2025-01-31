import CollegeCardsFilled from '@/components/CombinedDetails/CollegeCardsFilled'
import MajorFilter from '@/components/MajorComponents/MajorFilter'
import React from 'react'

const page = () => {
  return (
    <div className="!container ">
    <div className='flex md:gap-5'>
      <div className='max-h-screen sticky top-[93px] z-50 md:w-[30%]  lg:w-[25%] bg-green-800'>
    <MajorFilter filterArray={"college"} />

      </div>
      <div className=' min-h-screen flex-1'>
      <CollegeCardsFilled />
      </div>
    </div>
    <div >
        <div className="">
          <div className="">
        
          </div>
          <div className="">
            
            
          </div>
        </div></div>
    </div>
  )
}

export default page