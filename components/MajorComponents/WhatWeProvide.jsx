import React from "react";

import { TbArrowGuideFilled } from "react-icons/tb";
import { FaArrowRightLong } from "react-icons/fa6";
import { GiTeacher } from "react-icons/gi";

import { MagicCard } from "../ui/magic-card";
import { IoNewspaperOutline } from "react-icons/io5";
import { MdOutlineTipsAndUpdates } from "react-icons/md";
import { LuPartyPopper } from "react-icons/lu";
const WhatWeProvide = () => {
  return (
    <div className="grid mt-3 md:grid-cols-2 gap-5 ">
      <div className="  bg-[var(--lighter-bg-color)] flex flex-col justify-around p-3 rounded-xl ">
        <div>
          <h3 className="flex gap-2 items-center text-lg font-sans font-semibold text-[var(--active-color)]">
            <TbArrowGuideFilled />
            Counselling Guideline
          </h3>
          <p className="text-[var(--muted-color)] text-sm">
          Get expert counselling step-by-step to make informed decisions about your college and career.
          </p>
        </div>
        <div className="mt-2">
          <button className="py-1 flex items-center gap-2 text-white text-sm font-sans px-3 bg-[var(--h-bg-color)] hover:bg-[var(--active-color)]  hover:scale-95 transition-all duration-200 ease-in-out rounded-md">
            Get Started <FaArrowRightLong />
          </button>
        </div>
      </div>
      <div className="  bg-[var(--lighter-bg-color)] flex flex-col justify-around p-3 rounded-xl ">
        <div>
          <h3 className="flex gap-2 items-center text-lg font-sans font-semibold text-[var(--active-color)]">
            <GiTeacher />
            College Prediction
          </h3>
          <p className="text-[var(--muted-color)] text-sm">
          Get a personalized prediction tool to analyse the best colleges based on your preferences, scores, and interests.
          </p>
        </div>
        <div className="mt-2">
          <button className="py-1 flex items-center gap-2 text-white text-sm font-sans px-3 bg-[var(--h-bg-color)] hover:bg-[var(--active-color)]  hover:scale-95 transition-all duration-200 ease-in-out rounded-md">
            Get Started <FaArrowRightLong />
          </button>
        </div>
      </div>
      <div className="  bg-[var(--lighter-bg-color)] flex flex-col justify-around p-3 rounded-xl ">
        <div>
          <h3 className="flex gap-2 items-center text-lg font-sans font-semibold text-[var(--active-color)]">
            <IoNewspaperOutline />
            News & Updates
          </h3>
          <p className="text-[var(--muted-color)] text-sm">
          Stay informed with our real-time updates on your exams, admissions, and career trends at your fingertips
          </p>
        </div>
        <div className="mt-2">
          <button className="py-1 flex items-center gap-2 text-white text-sm font-sans px-3 bg-[var(--h-bg-color)] hover:bg-[var(--active-color)]  hover:scale-95 transition-all duration-200 ease-in-out rounded-md">
            Get Started <FaArrowRightLong />
          </button>
        </div>
      </div>
      <div className="  bg-[var(--lighter-bg-color)] flex flex-col justify-around p-3 rounded-xl ">
        <div>
          <h3 className="flex gap-2 items-center text-lg font-sans font-semibold text-[var(--active-color)]">
            <LuPartyPopper />
            Job Ready Courses
          </h3>
          <p className="text-[var(--muted-color)] text-sm">
          Sharpen your skills with industry-focused courses designed for real-world jobs
          </p>
        </div>
        <div className="mt-2">
          <button className="py-1 flex items-center gap-2 text-white text-sm font-sans px-3 bg-[var(--h-bg-color)] hover:bg-[var(--active-color)]  hover:scale-95 transition-all duration-200 ease-in-out rounded-md">
            Get Started <FaArrowRightLong />
          </button>
        </div>
      </div>
    </div>
  );
};

export default WhatWeProvide;
