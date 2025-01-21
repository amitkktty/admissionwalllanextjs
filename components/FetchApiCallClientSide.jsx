"use client";

import useAppStore from "@/Store/useAppStore";
import { useEffect } from "react";

const FetchApiCallClientSide = () => {
  const {
    topColleges,
    fetchTopColleges,
    topCourses,
    fetchTopCourses,
    fetchCourseNameList,
    courseNameList,
    colleges, fetchColleges,
  } = useAppStore();

  useEffect(() => {
    if (topColleges.length === 0) {
      fetchTopColleges();
    }
    if (topCourses.length === 0) {
      fetchTopCourses();
    }
  
  }, []);
};

export default FetchApiCallClientSide;
