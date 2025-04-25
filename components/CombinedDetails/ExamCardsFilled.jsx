'use client';
import dynamic from 'next/dynamic';

// Dynamically import components
const ExamListingCard = dynamic(() => import("../ExamListingCard"));
const SearchResults = dynamic(() => import("../MajorComponents/SearchResults"));
const SearchDropdown = dynamic(() => import("../test/SearchDropdown"));

// Regular imports for other modules
import useAppStore from "@/Store/useAppStore";
import { useEffect, useState } from "react";
import { FaListUl } from "react-icons/fa6";
import { IoGridOutline } from "react-icons/io5";

const ExamCardsFilled = () => {
  
  const { fetchExams, toggleEmptyExams, exams } = useAppStore();

  useEffect(() => {
    if (exams.length === 0) {
      fetchExams();
    }
  }, []);

  
  const [isGridMode, setIsGridMode] = useState(false);

  return (
    <>
      <div className="flex mb-3 sticky z-10 top-[93px] bg-gradient-to-bl from-[#ececff] to-[#d7f7d7]  py-2 gap-2">
        <div className="text-2xl hidden md:flex bg-white text-[var(--active-color)] rounded-md gap-2 items-center justify-center">
          <div
            onClick={() => setIsGridMode(false)}
            className={`p-2 cursor-pointer ${
              !isGridMode && "bg-[var(--active-color)] text-white"
            } rounded-md`}
          >
            <FaListUl />
          </div>
          <div
            onClick={() => setIsGridMode(true)}
            className={`p-2 cursor-pointer ${
              isGridMode && "bg-[var(--active-color)] text-white"
            } rounded-md`}
          >
            <IoGridOutline />
          </div>
        </div>
        <div className="flex-1 relative">
          <SearchDropdown page="exam" />
          <SearchResults />
        </div>
       {/* 
        <span className=" hidden md:block">
          <ShortFilter />
        </span> */}
      </div>
      <div className={`grid ${isGridMode && "grid-cols-2"} gap-3 mt-3`}>
        {exams.map((exam, index) => (
          <ExamListingCard key={index} object={exam} gridMode={isGridMode} />
        ))}
      </div>
      {/* load more button */}
      {/* <div className="flex justify-center mt-5 my-4">
        <button className="py-2 px-3  whitespace-nowrap text-xs  border border-[var(--active-color)] text-[var(--active-color)] hover:text-white hover:bg-[var(--active-color)] hover:shadow-lg hover:shadow-[var(--active-color)] font-raleway font-semibold rounded-lg transition-all duration-200 ease-in-out capitalize ">
          Load More Exmas
        </button>
      </div> */}
    </>
  );
};

export default ExamCardsFilled;
