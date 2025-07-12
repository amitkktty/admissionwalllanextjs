"use client";

import dynamic from "next/dynamic";

// Static imports — lightweight and safe
import { ChevronRight } from "lucide-react";
import { FaShoppingBag } from "react-icons/fa";
import useAppStore from "@/Store/useAppStore";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { removeDoubleQuotes } from "@/app/helperFuncions";

// Dynamically load heavy or animation-based components
const SmButton = dynamic(() => import("./SmButton"));


const TrendingCourses = ({ object }) => {
  const router = useRouter();
  const { topCourses } = useAppStore();

  const handleNavigate = (url) => {
    if (url) {
      router.push(`courses/${url}`);
    } 
  };

console.log("topCourses",topCourses)
  return (
    <>
      <div className="flex gap-3 md:items-center">
        <FaShoppingBag className="text-5xl text-[var(--active-color)]" />
        <div>
          <h3 className="text-lg text-[var(--active-color)] font-bold">
            Trending Courses
          </h3>
          <p className="text-[var(--muted-color)] leading-4 text-[14px]">
            Explore the top courses offered by reputable institutions
            across India
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-[1px] mt-3">
        {topCourses.map((course, index) => (
          <SmButton
            key={index}
            onClickC={handleNavigate}
            id={course.id}
            isMerge = {true}
            object={
              (course.course_short_name &&
                removeDoubleQuotes(course.course_short_name)) ||
              removeDoubleQuotes(course.course_name)
            }
          />
        ))}
        <Link href={'/courses'} className="py-1 flex justify-between items-center h-8 text-nowrap hover:bg-[var(--active-color)] hover:text-white px-4 text-[var(--active-color)] font-semibold rounded-full text-sm border border-[var(--active-color)] transition-all duration-300 ease-linear   bg-[var(--lighter-bg-color)]">
          View More <ChevronRight className="h-4 font-extrabold" />
        </Link>
      </div>
    </>
  );
};

export default TrendingCourses;
