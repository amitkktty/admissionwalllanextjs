'use client'
import useAppStore from "@/Store/useAppStore";
import { FaSearch } from "react-icons/fa";

const HeroSearchBox = () => {
    const { toggleSearch } = useAppStore();

  return (
    <div data-aos='fade-down' onClick={toggleSearch} className="bg-white relative rounded-full  focus:border pl-5  cursor-pointer flex md:w-full items-center mx-3 md:mx-0 text-black">
      <FaSearch className="text-[var(--muted-color)] mr-2" />
      <input
        type="text"
        placeholder="Search for, college, course or exam ......"
        className="w-[65%] md:w-full h-12   bg-transparent border-none outline-none  cursor-pointer "
        
        
      />
      <button className="bg-[var(--light-color)] absolute px-4 rounded-r-full text-sm h-full  top-0 right-0 text-[var(--active-color)] font-semibold">
        Search
      </button>
    </div>
  );
};

export default HeroSearchBox;
