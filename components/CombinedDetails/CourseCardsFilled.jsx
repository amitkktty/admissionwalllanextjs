"use client";

import { useEffect, useState } from "react";
import CollegeListingCard from "../CollegeListingCard";
import useAppStore from "@/Store/useAppStore";
import CustomLoading from "../CustomLoading";
import CourseListingCard from "../CourseListingCard";
import SearchDropdown from "../test/SearchDropdown";
import { IoGridOutline } from "react-icons/io5";
import { FaListUl } from "react-icons/fa";
import ShortFilter from "../MajorComponents/ShortFilter";

const CourseCardsFilled = () => {
  const { courses, fetchCourses, courseCount, toggleEmptyCourses, isLoading } =
    useAppStore();

  const [courseData, setCourseData] = useState([]);
  const [start, setStart] = useState(0);
  const [end, setEnd] = useState(6);
  const [isGridMode, setIsGridMode] = useState(false);

  const handleLoadMore = () => {
    toggleEmptyCourses();
    if (courseCount !== end) {
      setStart(end);
      setEnd(end + 4);
    }
  };

  useEffect(() => {
    if (end !== 0 && courses.length === 0) {
      fetchCourses(start, end);
    }
  }, [start, end]);

  useEffect(() => {
    if (courses.length !== 0) {
      setCourseData((prev) => [...prev, ...courses]);
    }
  }, [courses]);

  if (isLoading) return <CustomLoading />;

  return (
    <>
      <div className="flex mb-3 sticky z-10 top-[93px] bg-white py-2 gap-2">
        <div className="text-2xl hidden md:flex bg-slate-200 text-[var(--active-color)] rounded-md gap-2 items-center justify-center">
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
        <div className="flex-1">
          <SearchDropdown 
          page={'course'}
          //  items={indianColleges}
          />
          {/* <div className="flex gap-2  text-xs font-semibold text-[var(--active-color)] mt-1 px-2 ">
            <button className="hover:underline">JeeMain</button>
            <button className="hover:underline">NEET</button>
            <button className="hover:underline">CAT</button>
            <button className="hover:underline">GATE</button>
            <button className="hover:underline">JEE Advanced</button>
          </div> */}
        </div>

        <span className=" hidden md:block">
          <ShortFilter />
        </span>
      </div>

      <div className={`${isGridMode && 'columns-2'} `}>
        {courseData.map((course, index) => (
          <span key={index}>
            <CourseListingCard object={course} gridMode={isGridMode} />
          </span>
        ))}
       
      </div>
       {/* load more button */}
       <div className="flex justify-center mt-5 my-4">
          {isLoading || courseData.length === 0 ? (
            <CustomLoading />
          ) : (
            <button
              onClick={handleLoadMore}
              className="py-2 px-3  whitespace-nowrap text-xs  border border-[var(--active-color)] text-[var(--active-color)] hover:text-white hover:bg-[var(--active-color)] hover:shadow-lg hover:shadow-[var(--active-color)] font-raleway font-semibold rounded-lg transition-all duration-200 ease-in-out capitalize "
            >
              Load More Courses
            </button>
          )}
        </div>
    </>
  );
};

export default CourseCardsFilled;
