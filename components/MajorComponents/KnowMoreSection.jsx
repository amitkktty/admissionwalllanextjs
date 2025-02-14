import { ChevronRight } from "lucide-react";
import React from "react";

const KnowMoreSection = () => {
  return (
    <div data-aos='fade-up' className=" h-[250px] relative text-center know-your-chance  w-full object-cover">
      <div className=" flex justify-center items-center flex-col bg-[#4f19cc9a] absolute top-0 left-0 h-full w-full">
        <h1 data-aos='fade-up' className=" md:text-4xl text-2xl font-bold font-raleway  text-white">
          Still Thinking, Where to Apply?
        </h1>
        <p data-aos='fade-up' data-aos-delay='100' className="text-[14px]  px-5 md:px-3 font-sans text-white">
          We are here to guide you at every single step of admission. Click
          here!
        </p>
        <button data-aos='fade-up' data-aos-delay='100' className=" flex justify-between items-center hover:bg-[var(--active-color)] transition-all duration-200 ease-in-out hover:scale-95 font-raleway font-semibold mt-4 bg-[var(--h-bg-color)] text-white py-2 px-4 rounded-sm">
          Start Now <ChevronRight className="h-5" />
        </button>
      </div>
    </div>
  );
};

export default KnowMoreSection;
