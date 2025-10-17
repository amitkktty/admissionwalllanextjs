"use client";

import useAppStore from "@/Store/useAppStore";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Static imports — essential or small
import { getRequest } from "@/app/helperFuncions";
import CustomLoading from "../CustomLoading";
import NoResultFound from "../NoResultFound";

// Dynamic import for potentially heavier UI component
const CollegeCardSlide = dynamic(() =>
  import("../MajorComponents/CollegeCardSlide")
);

const getPopularColleges = async (id = "") => {
  const popularColleges = await getRequest(
    `/college/popular-with-course?limit=25${id ? `&course=${id}` : ""}`
  );
  return popularColleges;
};

const PopularCollegesFilled = ({ isAll = false }) => {
  const { activeCourseId } = useAppStore();
  const [colleges, setColleges] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let courseFetchingId = null;
    if (courseFetchingId) clearTimeout(courseFetchingId);
    setIsLoading(true);
    courseFetchingId = setTimeout(async () => {
      const collegesResponse = await getPopularColleges(isAll ? "" : activeCourseId);
      setColleges(collegesResponse);
      setIsLoading(false);
    }, 300);
  }, [activeCourseId, isAll]);

  if (isLoading) return <CustomLoading />;
  if (!colleges.length && !isLoading) return <NoResultFound />;
  return <CollegeCardSlide object={colleges} />;
};

export default PopularCollegesFilled;
