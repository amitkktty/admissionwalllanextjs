"use client";
import useAppStore from "@/Store/useAppStore";
import CollegeCardSlide from "../MajorComponents/CollegeCardSlide";
import { useEffect, useState } from "react";

const PopularCollegesFilled = () => {
  const {
    topColleges,
    activeCourseId,
    topCollegeBasedOnCourse,
    fetchTopCollegeBasedOnCourse,
  } = useAppStore();
  const [colleges, setColleges] = useState([]);
  useEffect(() => {
    if (activeCourseId) {
      fetchTopCollegeBasedOnCourse(activeCourseId);
    } else {
      setColleges(topColleges);
    }
    console.log('topCollegeBasedOnCourse1',topCollegeBasedOnCourse);

  }, [activeCourseId]);

  useEffect(() => {
    if (activeCourseId) {
      console.log('topCollegeBasedOnCourse',topCollegeBasedOnCourse);
      setColleges(topCollegeBasedOnCourse);
    }else{
      setColleges(topColleges);
    }
  }, [topCollegeBasedOnCourse,topColleges]);

  if (!colleges.length) return <p>Loading.....</p>;
  
  return <CollegeCardSlide object={colleges} />;
};

export default PopularCollegesFilled;
