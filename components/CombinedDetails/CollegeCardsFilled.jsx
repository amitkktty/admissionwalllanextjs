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
import SearchResults from "../MajorComponents/SearchResults";

const CollegeCardsFilled = () => {
  const { colleges, fetchColleges, filterResultCount, isLoading } =
    useAppStore();

  const [collegesData, setCollegesData] = useState([]);
  const [start, setStart] = useState(0);
  const [end, setEnd] = useState(5);
  const [isGridMode, setIsGridMode] = useState(false);

  // Append new data when colleges update
  useEffect(() => {
  if (colleges.length > 0) {
    setCollegesData((prev) => {
      const existingIds = new Set(prev.map((college) => college.id)); // Store existing college IDs
      const newColleges = colleges.filter((college) => !existingIds.has(college.id)); // Filter out duplicates
      return [...prev, ...newColleges]; // Append only new colleges
    });
  }
}, [colleges]);


  // Load more colleges
  const handleLoadMore = () => {
    if (end + 5 < filterResultCount) {
      setStart(end);
      setEnd(end + 5);
    } else {
      setEnd(filterResultCount);
    }
  };
  // Fetch first 5 colleges initially
  useEffect(() => {
    fetchColleges(start, end);
  }, [end]);

  if (isLoading && collegesData.length === 0) return <CustomLoading />;
  if (!collegesData.length && !isLoading) return <NoResultFound />;

  return (
    <>
      {/* Top filters and controls */}
      <div
        data-aos="fade-up"
        className="flex mb-3  z-10  py-2 gap-2 bg-gradient-to-bl from-[#ececff] to-[#d7f7d7]"
      >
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
          <SearchDropdown page="college" />
          <SearchResults />
        </div>
        {/* <span className="hidden md:block">
          <ShortFilter />
        </span> */}
      </div>

      {/* College count display */}
      <p className="text-md -mt-3 mb-3 font-semibold">
        Showing{" "}
        <span className="text-[var(--active-color)]">
          {collegesData.length}
        </span>{" "}
        out of{" "}
        <span className="text-[var(--active-color)]">{filterResultCount}</span>{" "}
        Colleges
      </p>

      {/* College Cards */}
      <div className={`${isGridMode && "md:columns-2"}`}>
        {collegesData.map((college, index) => (
          <CollegeListingCard
            key={index}
            object={college}
            GridMode={isGridMode}
          />
        ))}
      </div>

      {/* Load More Button */}
      <div className="flex justify-center mt-5 my-4">
        {collegesData.length < filterResultCount ? (
          <button
            onClick={handleLoadMore}
            className="py-2 px-3 text-xs border border-[var(--active-color)] text-[var(--active-color)] hover:text-white hover:bg-[var(--active-color)] hover:shadow-lg hover:shadow-[var(--active-color)] font-semibold rounded-lg transition-all duration-200 ease-in-out capitalize"
          >
            Load More Colleges
          </button>
        ) : (
          <p className="text-sm text-gray-500">No more colleges to show.</p>
        )}
      </div>
    </>
  );
};

export default CollegeCardsFilled;
