"use client";

import useAppStore from "@/Store/useAppStore";
import { useEffect } from "react";

const FetchApiCallClientSide = () => {
  const {
    topColleges,
    fetchTopColleges,
    topCourses,
    fetchTopCourses,
    topExams,
    fetchTopExams,
    fetchCourseNameList,
    courseNameList,
    colleges, fetchColleges,
    fetchTopCountries,
    topCountries

  } = useAppStore();

  useEffect(() => {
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
};

export default FetchApiCallClientSide;
