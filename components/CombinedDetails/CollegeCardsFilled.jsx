"use client";

import { useEffect, useState } from "react";
import CollegeListingCard from "../CollegeListingCard";
import useAppStore from "@/Store/useAppStore";
import CustomLoading from "../CustomLoading";
import NoResultFound from "../NoResultFound";

const CollegeCardsFilled = () => {
  const {
    colleges,
    fetchColleges,
    collegeCount,
    toggleEmptyColleges,
    isLoading,
  } = useAppStore();

  const [collegesData, setCollegesData] = useState([]);
  const [start, setStart] = useState(0);
  const [end, setEnd] = useState(10);

  const handleLoadMore = () => {
    toggleEmptyColleges();
    if (collegeCount !== end) {
      setStart(end);
      setEnd(end + 5);
    }
  };

  useEffect(() => {
    if (end !== 0 && colleges.length === 0) {
      fetchColleges(start, end);
    }
  }, [start, end]);

  useEffect(() => {
    // if (colleges.length !== 0) {
    //   setCollegesData((prevColleges) => [...prevColleges, ...colleges]);
    // }
    setCollegesData(colleges);
  }, [colleges]);

  if (isLoading) return <CustomLoading />;
  if (!collegesData && !isLoading) return <NoResultFound/>;

  return (
    <div>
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
          <button
            onClick={handleLoadMore}
            className="py-2 px-3  whitespace-nowrap text-xs  border border-[var(--active-color)] text-[var(--active-color)] hover:text-white hover:bg-[var(--active-color)] hover:shadow-lg hover:shadow-[var(--active-color)] font-raleway font-semibold rounded-lg transition-all duration-200 ease-in-out capitalize "
          >
            Load More Colleges
          </button>
        )}
      </div>
    </div>
  );
};

export default CollegeCardsFilled;
