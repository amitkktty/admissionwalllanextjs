'use client'
import useAppStore from "@/Store/useAppStore";
import Link from "next/link";
import { FaSearch } from "react-icons/fa";

const HeroSearchBox = () => {
    const { toggleSearch } = useAppStore();

  return (
    <div data-aos='fade-down'  className="bg-white relative rounded-full  focus:border pl-5  cursor-pointer flex md:w-full items-center mx-3 md:mx-0 text-black">
      <FaSearch className="text-[var(--muted-color)] -ml-2 mr-2" />
      <input
      onClick={toggleSearch}
        type="text"
        placeholder="Search College, Course, Exam..."
        className="w-[65%] md:w-full h-11 placeholder:text-sm md:placeholder:text-[16px]  bg-transparent border-none outline-none  cursor-pointer "
        
        
      />
      <Link href={'/colleges'} >
      <button className="bg-[var(--light-color)] absolute px-2 rounded-r-full text-sm h-full  top-0 right-0 text-[var(--active-color)] font-semibold">
        Search
      </button>
      </Link>
    </div>
  );
};

export default HeroSearchBox;
