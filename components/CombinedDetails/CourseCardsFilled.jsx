"use client";

import { useEffect, useState } from "react";
import CollegeListingCard from "../CollegeListingCard";
import useAppStore from "@/Store/useAppStore";
import CustomLoading from "../CustomLoading";
import CourseListingCard from "../CourseListingCard";

const CourseCardsFilled = () => {
  const { courses, fetchCourses, courseCount, toggleEmptyCourses, isLoading } = useAppStore();

  const [courseData, setCourseData] = useState([]);
  const [start, setStart] = useState(0);
  const [end, setEnd] = useState(10);

  const handleLoadMore = () => {
    toggleEmptyCourses();
    if (courseCount !== end) {
      setStart(end);
      setEnd(end + 5);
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
    <div>
      {courseData.map((course, index) => (
        <span key={index}>
          <CourseListingCard object={course} />
        </span>
      ))}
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
    </div>
  );
};

export default CourseCardsFilled;
