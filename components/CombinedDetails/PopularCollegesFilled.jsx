"use client";

import dynamic from "next/dynamic";
import useAppStore from "@/Store/useAppStore";
import { useEffect, useState } from "react";

// Static imports — essential or small
import CustomLoading from "../CustomLoading";
import NoResultFound from "../NoResultFound";

// Dynamic import for potentially heavier UI component
const CollegeCardSlide = dynamic(() => import("../MajorComponents/CollegeCardSlide"));


const PopularCollegesFilled = () => {
  const {
    topColleges,
    activeCourseId,
    topCollegeBasedOnCourse,
    fetchTopCollegeBasedOnCourse,
    isLoading,
  } = useAppStore();
  const [colleges, setColleges] = useState([]);
  useEffect(() => {
    if (activeCourseId) {
      fetchTopCollegeBasedOnCourse(activeCourseId);
    } else {
      setColleges(topColleges);
    }
  }, [activeCourseId]);

  useEffect(() => {
    if (activeCourseId) {
      setColleges(topCollegeBasedOnCourse);
    } else {
      setColleges(topColleges);
    }
  }, [topCollegeBasedOnCourse, topColleges]);

  // if (!colleges.length) return <p>Loading.....</p>;
  if (isLoading && !colleges.length) return <CustomLoading />;
  if (!colleges.length && !isLoading) return <NoResultFound />;
  return <CollegeCardSlide object={colleges} />;
};

export default PopularCollegesFilled;
