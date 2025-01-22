"use client";

import { useEffect, useState } from "react";
import CollegeListingCard from "../CollegeListingCard";
import useAppStore from "@/Store/useAppStore";
import CustomLoading from "../CustomLoading";

const CollegeCardsFilled = () => {
  const {
    colleges,
    fetchColleges,
    collegeCount,
    toggleEmptyColleges,
    isLoading,
  } = useAppStore();

  const [collegesData, setCollegesData] = useState([]);
  const [start, setStart] = useState(2);
  const [end, setEnd] = useState(4);

  const handleLoadMore = () => {
    toggleEmptyColleges();
    if (collegeCount !== end) {
      setStart(end);
      setEnd(end + 1);
    }
  };

  useEffect(() => {
    if (end !== 0 && colleges.length === 0) {
      fetchColleges(start, end);
    }
  }, [start, end]);

  useEffect(() => {
    if (colleges.length !== 0) {
      setCollegesData((prevColleges) => [...prevColleges, ...colleges]);
    }
  }, [colleges]);

  // if (isLoading) return <CustomLoading />;

  return (
    <div className="">
      <button
            onClick={handleLoadMore}
            className="text-[var(--active-color)] bg-white border border-[var(--active-color)] hover:bg-[var(--active-color)] hover:text-white hover:shadow-md shadow-[var(--active-color)] py-2 px-4 rounded-md"
          >
            Load More
          </button>
      {collegesData.map((college, index) => (
        <span key={index}>
          <CollegeListingCard object={college} />
        </span>
      ))}
      {/* load more button */}
      <div className="flex justify-center mt-5 my-4">
        {isLoading || collegesData.length === 0 ? (
          <CustomLoading />
        ) : (
         ''
        )}
         <button
            onClick={handleLoadMore}
            className="bg-primary text-white py-2 px-4 rounded-md"
          >
            Load More
          </button>
      </div>
    </div>
  );
};

export default CollegeCardsFilled;
