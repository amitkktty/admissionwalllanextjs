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
      <div data-aos='fade-right' className="  bg-[var(--lighter-bg-color)] flex flex-col justify-around p-3 rounded-xl ">
        <div>
          <h3 className="flex gap-2 items-center text-lg font-sans font-semibold text-[var(--active-color)]">
            <TbArrowGuideFilled />
            Counselling Guideline
          </h3>
          <p className="text-[var(--muted-color)] text-sm">
          Receive expert counselling step by step to make well-informed decisions about your college and career. Get guidance on course selection, entrance exams, scholarships, and career opportunities to ensure a successful academic journey and a bright professional future.
          </p>
        </div>
        <div className="mt-2">
          <button className="py-1 flex items-center gap-2 text-white text-sm font-sans px-3 bg-[var(--h-bg-color)] hover:bg-[var(--active-color)]  hover:scale-95 transition-all duration-200 ease-in-out rounded-md">
            Get Started <FaArrowRightLong />
          </button>
        </div>
      </div>
      <div data-aos='fade-left' className="  bg-[var(--lighter-bg-color)] flex flex-col justify-around p-3 rounded-xl ">
        <div>
          <h3 className="flex gap-2 items-center text-lg font-sans font-semibold text-[var(--active-color)]">
            <GiTeacher />
            College Prediction
          </h3>
          <p className="text-[var(--muted-color)] text-sm">
          Access a personalized prediction tool to analyze and discover the best colleges tailored to your preferences, academic scores, and career interests. Make informed decisions with AI-driven insights, ensuring the perfect match for your educational and professional goals.
          </p>
        </div>
        <div className="mt-2">
          <button className="py-1 flex items-center gap-2 text-white text-sm font-sans px-3 bg-[var(--h-bg-color)] hover:bg-[var(--active-color)]  hover:scale-95 transition-all duration-200 ease-in-out rounded-md">
            Get Started <FaArrowRightLong />
          </button>
        </div>
      </div>
      <div data-aos='fade-right' className="  bg-[var(--lighter-bg-color)] flex flex-col justify-around p-3 rounded-xl ">
        <div>
          <h3 className="flex gap-2 items-center text-lg font-sans font-semibold text-[var(--active-color)]">
            <IoNewspaperOutline />
            News & Updates
          </h3>
          <p className="text-[var(--muted-color)] text-sm">
          Stay informed with real-time updates on exams, admissions, and career trends, all at your fingertips. Get instant notifications, expert insights, and the latest news to help you stay ahead in your academic and professional journey.
          </p>
        </div>
        <div className="mt-2">
          <button className="py-1 flex items-center gap-2 text-white text-sm font-sans px-3 bg-[var(--h-bg-color)] hover:bg-[var(--active-color)]  hover:scale-95 transition-all duration-200 ease-in-out rounded-md">
            Get Started <FaArrowRightLong />
          </button>
        </div>
      </div>
      <div data-aos='fade-left' className="  bg-[var(--lighter-bg-color)] flex flex-col justify-around p-3 rounded-xl ">
        <div>
          <h3 className="flex gap-2 items-center text-lg font-sans font-semibold text-[var(--active-color)]">
            <LuPartyPopper />
            Job Ready Courses
          </h3>
          <p className="text-[var(--muted-color)] text-sm">
          Enhance your expertise with industry-focused courses tailored to equip you with practical skills, preparing you for real-world jobs. Gain hands-on experience and in-depth knowledge to excel in your career and stand out in competitive job markets.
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
