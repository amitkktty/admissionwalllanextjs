"use client";
import useAppStore from "@/Store/useAppStore";
import SmButton from "../SmButton";
import { useEffect } from "react";

const PopularCollegeCourses = () => {
  const { courseNameList,fetchCourseNameList, setActiveCourseId, activeCourseId } = useAppStore();

  
  useEffect(() => {
    if (courseNameList.length === 0) {
      fetchCourseNameList();
    }
  }, []);


  if (courseNameList.length === 0) return null;
  function removeDoubleQuotes(input) {
    if (!input) return "";
    if (input.includes('"')) return input.replace(/"/g, "");
    return input;
  }

  return (
    <div className="flex gap-2">
      <SmButton
        object={"All"}
        onClickC={setActiveCourseId}
        className={`${
          activeCourseId === null && "bg-[var(--active-color)] text-white"
        }`}
      />
      <div className="flex mb-3 gap-2 overflow-x-auto scrollbar-hide">
        {courseNameList.map((course, index) => (
          <SmButton
            key={index}
            onClickC={setActiveCourseId}
            id={course.id}
            object={course.course_short_name && removeDoubleQuotes(course.course_short_name) || removeDoubleQuotes(course.course_name)}
            className={`${
              course.id === activeCourseId &&
              "bg-[var(--active-color)] text-white"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default PopularCollegeCourses;
