import { ChevronRight } from 'lucide-react'
import React from 'react'

const KnowMoreSection = () => {
  return (
    <div className=" h-[250px] relative text-center  bg-[url('/Others/know-chance-img.jpeg')] w-full object-cover">
        <div className=" flex justify-center items-center flex-col bg-[#4f19cc9a] absolute top-0 left-0 h-full w-full">
          <h1 className=" md:text-4xl text-2xl font-bold font-raleway  text-white">
            Know ipsum dolor sit amet.
          </h1>
          <p className="text-[14px]  px-5 md:px-3 font-sans text-white">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dicta,
            mollitia.
          </p>
          <button className=" flex justify-between items-center hover:bg-[var(--active-color)] transition-all duration-200 ease-in-out hover:scale-95 font-raleway font-semibold mt-4 bg-[var(--h-bg-color)] text-white py-2 px-4 rounded-sm">
            Start Now <ChevronRight className="h-5" />
          </button>
        </div>
      </div>
  )
}

export default KnowMoreSection
