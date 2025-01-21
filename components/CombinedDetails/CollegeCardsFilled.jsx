"use client";

import { useEffect, useState } from "react";
import CollegeListingCard from "../CollegeListingCard";
import useAppStore from "@/Store/useAppStore";

const CollegeCardsFilled = () => {
  const { colleges, fetchColleges } = useAppStore();


  


  useEffect(() => {
    if (colleges.length === 0) {
      fetchColleges();
    }
  }, []);
  if (colleges.length === 0) {
    return (
      <div className="h-full flex justify-center w-full mt-10">
        <div class="flex flex-row gap-2">
        <div class="w-4 h-4 rounded-full bg-blue-700 animate-bounce [animation-delay:.7s]"></div>
        <div class="w-4 h-4 rounded-full bg-blue-700 animate-bounce [animation-delay:.3s]"></div>
        <div class="w-4 h-4 rounded-full bg-blue-700 animate-bounce [animation-delay:.7s]"></div>
      </div>
      </div>
    );
  }
  return (
    <div className="">
      {colleges.map((college, index) => (
        <span key={index}>
          <CollegeListingCard object={college} />
        </span>
      ))}
    </div>
  );
};

export default CollegeCardsFilled;
