"use client";

import CourseCard from "@/components/CourseCard";
import CourseListingCard from "@/components/CourseListingCard";
import MajorPagination from "@/components/MajorPagination";
import { useEffect, useState } from "react";

const PopularCoursesWithPagination = ({ object }) => {
  const pageShow = 3;

  
  const [sIndex, setSIndex] = useState(0);
  const [eIndex, setEIndex] = useState(pageShow);
  const [totalPage, setTotalPage] = useState(0);

  const handlePageChange = (page) => {
    const newStartIndex = page * pageShow - pageShow;
    const newEndIndex = page * pageShow;
    setSIndex(newStartIndex);
    setEIndex(Math.min(newEndIndex, object.length));
  };

  useEffect(() => {
    object && setTotalPage(Math.ceil(object.length / pageShow));
  }, [object]);
  if (!object) return null;
  return (
    <div>
      {object.slice(sIndex, eIndex).map((course, index) => (
        <CourseListingCard key={index} object={course} />
      ))}
      {/* Pagination */}
      {/* <CourseListingCard/> */}
      {object.length > pageShow && (
        <div className="my-3">
          <MajorPagination
            totalPages={totalPage}
            onPageChange={handlePageChange}
          />
        </div>
      )}
    </div>
  );
};

export default PopularCoursesWithPagination;
