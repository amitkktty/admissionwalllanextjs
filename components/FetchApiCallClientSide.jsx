"use client";

import useAppStore from "@/Store/useAppStore";
import Aos from "aos";
import { useEffect } from "react";

const FetchApiCallClientSide = () => {
  const {
    topColleges,
    fetchTopColleges,
    topCourses,
    fetchTopCourses,
    topExams,
    fetchTopExams,
    fetchTopCountries,
    topCountries,
    fetchCount,
    universityCount,
    collegeCount,
    courseCount,
    examCount,
  } = useAppStore();

  // useEffect(() => {
  //   const handleContextMenu = (e) => e.preventDefault();

  //   const handleKeyDown = (e) => {
  //     if (
  //       e.code === "F12" ||
  //       (e.ctrlKey &&
  //         e.shiftKey &&
  //         ["I", "J", "C"].includes(e.key.toUpperCase())) ||
  //       (e.ctrlKey && e.key.toUpperCase() === "U")
  //     ) {
  //       e.preventDefault();
  //     }
  //   };

  //   document.addEventListener("contextmenu", handleContextMenu);
  //   document.addEventListener("keydown", handleKeyDown);

  //   return () => {
  //     document.removeEventListener("contextmenu", handleContextMenu);
  //     document.removeEventListener("keydown", handleKeyDown);
  //   };
  // }, []);

  useEffect(() => {
    if (!universityCount || !collegeCount || !courseCount || !examCount) {
      fetchCount();
    }
    if (topColleges.length === 0) {
      fetchTopColleges();
    }
    if (topCourses.length === 0) {
      fetchTopCourses();
    }
    if (topExams.length === 0) {
      fetchTopExams();
    }
    if (topCountries.length === 0) {
      fetchTopCountries();
    }
  }, []);

  useEffect(() => {
    Aos.init({duration: 1000,});
  }, []);
};

export default FetchApiCallClientSide;
