"use client";

import dynamic from "next/dynamic";

// Static imports — lightweight and necessary early
import useAppStore from "@/Store/useAppStore";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { removeDoubleQuotes } from "@/app/helperFuncions";

// Dynamic import for potentially heavier custom component
const SmButton = dynamic(() => import("../SmButton"));

const PopularCollegeCourses = ({ collegeCoursesList }) => {
  const { setActiveCourseId, activeCourseId } = useAppStore();

  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    const checkScrollability = () => {
      if (!scrollContainerRef.current) return;
      const { scrollLeft, scrollWidth, clientWidth } =
        scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth);
    };

    checkScrollability();

    // Ensure the element exists before observing
    if (scrollContainerRef.current) {
      const observer = new ResizeObserver(checkScrollability);
      observer.observe(scrollContainerRef.current);

      scrollContainerRef.current.addEventListener("scroll", checkScrollability);
      window.addEventListener("resize", checkScrollability);

      return () => {
        observer.disconnect();
        window.removeEventListener("resize", checkScrollability);
        scrollContainerRef.current?.removeEventListener(
          "scroll",
          checkScrollability
        );
      };
    }
  }, [collegeCoursesList]);

  if (collegeCoursesList.length === 0) return null;

  function course(id) {
    if (!id) return "All";
    const course = collegeCoursesList.find((course) => course.id === id);
    return (
      (course?.shortName && removeDoubleQuotes(course.shortName)) ||
      removeDoubleQuotes(course?.name)
    );
  }

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  return (
    <div data-aos="fade-up" className="flex items-center gap-2 w-full">
      {/* Show left button only if scrollable */}
      {canScrollLeft && (
        <button
          onClick={scrollLeft}
          className="p-2 bg-gray-200 rounded-full hover:bg-gray-300 active:scale-90"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      )}

      <div className="flex-1 overflow-hidden">
        <div
          ref={scrollContainerRef}
          className="flex gap-2 overflow-x-auto scrollbar-hide scroll-smooth w-full"
        >
          <SmButton
            object={course(null)}
            onClickC={setActiveCourseId}
            className={`${
              !activeCourseId &&
              " bg-[var(--active-color)] text-white cursor-not-allowed"
            }`}
          />
          {/* Scrollable Course List */}
          {collegeCoursesList.map((course, index) => (
            <SmButton
              key={index}
              onClickC={setActiveCourseId}
              id={course.id}
              object={
                ((course.shortName && removeDoubleQuotes(course.shortName)) ||
                  removeDoubleQuotes(course.name)) +
                "  (" +
                course.collegeCount +
                ")"
              }
              className={`${
                activeCourseId === course.id
                  ? " bg-[var(--active-color)] text-white cursor-not-allowed"
                  : "hover:bg-[var(--active-color)] hover:text-white"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Show right button only if scrollable */}
      {canScrollRight && (
        <button
          onClick={scrollRight}
          className="p-2 bg-gray-200 rounded-full hover:bg-gray-300 active:scale-90"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};

export default PopularCollegeCourses;
