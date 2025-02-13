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
    fetchTopCountries,
    topCountries,
    fetchCount,
    universityCount,
    collegeCount,
    courseCount,
    examCount,
  } = useAppStore();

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
};

export default FetchApiCallClientSide;
