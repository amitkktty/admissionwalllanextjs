"use client";
import useAppStore from "@/Store/useAppStore";
import SmButton from "../SmButton";
import { useEffect, useState } from "react";
import { CircleX } from "lucide-react";

const PopularCollegeCourses = () => {
  const {
    courseNameList,
    fetchCourseNameList,
    setActiveCourseId,
    activeCourseId,
  } = useAppStore();

  useEffect(() => {
    if (courseNameList.length === 0) {
      fetchCourseNameList();
    }
  }, []);

  if (courseNameList.length === 0) return null;
  function removeDoubleQuotes(input) {
    if (!input) return "";
    const strInput = String(input);
    if (strInput.includes('"')) return strInput.replace(/"/g, "");
    return strInput;
  }

  function course(id) {
    if (!id) return "All";
    const course = courseNameList.find((course) => course.id === id);
    const courseName =
      (course.course_short_name &&
        removeDoubleQuotes(course.course_short_name)) ||
      removeDoubleQuotes(course.course_name);

    return courseName;
  }

  return (
    <div data-aos='fade-up' className="flex gap-1">
      <div className="relative">
        {activeCourseId && (
          <CircleX onClick={()=>setActiveCourseId(null)} className=" absolute cursor-pointer text-red-500 bg-[white] rounded-full -top-3 -right-1 text-sm" />
        )}
        <SmButton
          object={course(activeCourseId)}
          onClickC={setActiveCourseId}
          className={"bg-[var(--active-color)] text-white cursor-not-allowed"}
        />
      </div>
      <div className="flex mb-3 gap-[1px] overflow-x-auto scrollbar-hide">
        {courseNameList.map(
          (course, index) =>
            course.id !== activeCourseId && (
              <SmButton
                key={index}
                onClickC={setActiveCourseId}
                id={course.id}
                object={
                  (course.course_short_name &&
                    removeDoubleQuotes(course.course_short_name)) ||
                  removeDoubleQuotes(course.course_name)
                }
                className={"hover:bg-[#382b81]"}
              />
            )
        )}
      </div>
    </div>
  );
};

export default PopularCollegeCourses;
