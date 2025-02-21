"use client";

import { useEffect, useState } from "react";
import CollegeListingCard from "../CollegeListingCard";
import useAppStore from "@/Store/useAppStore";
import CustomLoading from "../CustomLoading";
import NoResultFound from "../NoResultFound";
import SearchDropdown from "../test/SearchDropdown";
import ShortFilter from "../MajorComponents/ShortFilter";
import { FaListUl } from "react-icons/fa6";
import { IoGridOutline } from "react-icons/io5";

const CollegeCardsFilled = () => {
  const {
    colleges,
    fetchColleges,
    collegeCount,
    toggleEmptyColleges,
    isLoading,
  } = useAppStore();

  const [collegesData, setCollegesData] = useState([]);
  const [start, setStart] = useState(0);
  const [end, setEnd] = useState(10);
  const [isGridMode, setIsGridMode] = useState(false);

  const handleLoadMore = () => {
    toggleEmptyColleges();
    if (collegeCount !== end) {
      setStart(end);
      setEnd(end + 5);
    }
  };

  useEffect(() => {
    if (end !== 0 && colleges.length === 0) {
      fetchColleges(start, end);
    }
  }, [start, end]);

  useEffect(() => {
    // if (colleges.length !== 0) {
    //   setCollegesData((prevColleges) => [...prevColleges, ...colleges]);
    // }
    setCollegesData(colleges);
  }, [colleges]);

  if (isLoading) return <CustomLoading />;
  if (!collegesData && !isLoading) return <NoResultFound />;

  return (
    <>
      <div data-aos='fade-up' className="md:flex mb-3 sticky z-10 hidden top-[93px]  py-2 gap-2 bg-gradient-to-bl from-[#ececff] to-[#d7f7d7]">
        <div className="text-2xl hidden md:flex bg-white text-[var(--active-color)] rounded-md gap-2 items-center justify-center">
          <div onClick={()=>setIsGridMode(false)} className={`p-2 cursor-pointer ${!isGridMode && 'bg-[var(--active-color)] text-white'} rounded-md`}>
            <FaListUl />
          </div>
          <div onClick={()=>setIsGridMode(true)} className={`p-2 cursor-pointer ${isGridMode && 'bg-[var(--active-color)] text-white'} rounded-md`}>
            <IoGridOutline />
          </div>
        </div>
        <div className="flex-1">
          <SearchDropdown
          //  items={indianColleges}
          page={'college'}
          />
          {/* <div className="flex gap-2  text-xs font-semibold text-[var(--active-color)] mt-1 px-2 ">
            <button className="hover:underline">JeeMain</button>
            <button className="hover:underline">NEET</button>
            <button className="hover:underline">CAT</button>
            <button className="hover:underline">GATE</button>
            <button className="hover:underline">JEE Advanced</button>
          </div> */}
        </div>

        <span className=" hidden  md:block">
          <ShortFilter />
        </span>
      </div>
      <div className={`${isGridMode && "md:columns-2"}`}>
        {collegesData.map((college, index) => (
          <span key={index}>
            <CollegeListingCard object={college} GridMode={isGridMode} />
          </span>
        ))}
      </div>
      {/* load more button */}
      <div className="flex justify-center mt-5 my-4">
        {isLoading || collegesData.length === 0 ? (
          <CustomLoading />
        ) : (
          <button
            onClick={handleLoadMore}
            className="py-2 px-3  whitespace-nowrap text-xs  border border-[var(--active-color)] text-[var(--active-color)] hover:text-white hover:bg-[var(--active-color)] hover:shadow-lg hover:shadow-[var(--active-color)] font-raleway font-semibold rounded-lg transition-all duration-200 ease-in-out capitalize "
          >
            Load More Colleges
          </button>
        )}
      </div>
    </>
  );
};

export default CollegeCardsFilled;
