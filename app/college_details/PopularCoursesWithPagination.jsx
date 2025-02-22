"use client";

import CourseCard from "@/components/CourseCard";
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
    setTotalPage(Math.ceil(object.length / pageShow));
  }, [object]);
  return (
    <div>
      {object.slice(sIndex, eIndex).map((course, index) => (
        <CourseCard key={index} object={course} />
      ))}
      {/* Pagination */}

      {(object.length > pageShow) && (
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
