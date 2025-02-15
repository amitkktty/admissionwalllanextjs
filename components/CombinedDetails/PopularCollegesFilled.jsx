"use client";
import useAppStore from "@/Store/useAppStore";
import { useEffect, useState } from "react";
import CustomLoading from "../CustomLoading";
import CollegeCardSlide from "../MajorComponents/CollegeCardSlide";
import NoResultFound from "../NoResultFound";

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
      console.log("topColleges", topColleges);
      setColleges(topColleges);
    }
  }, [topCollegeBasedOnCourse, topColleges]);

  // if (!colleges.length) return <p>Loading.....</p>;
  if (isLoading && !colleges.length) return <CustomLoading />;
  if (!colleges.length && !isLoading) return <NoResultFound />;
  return <CollegeCardSlide object={colleges} />;
};

export default PopularCollegesFilled;
