import React from "react";

import { TbArrowGuideFilled } from "react-icons/tb";
import { FaArrowRightLong } from "react-icons/fa6";
import { GiTeacher } from "react-icons/gi";

import { MagicCard } from "../ui/magic-card";
import { IoNewspaperOutline } from "react-icons/io5";
import { MdOutlineTipsAndUpdates } from "react-icons/md";
import { LuPartyPopper } from "react-icons/lu";
import Link from "next/link";
const WhatWeProvide = () => {
  return (
    <div className="grid mt-3 md:grid-cols-2 gap-5 ">
      <div className=" relative  bg-[var(--active-color)] text-white flex flex-col justify-around p-3 rounded-xl ">
        <div className="flex gap-2">
          <div>
            <h3 className="flex gap-2 items-center text-lg font-sans font-semibold ">
              <TbArrowGuideFilled />
              Counselling Guideline
            </h3>
            <p className=" text-sm">
              Receive expert counselling step by step to make well-informed
              decisions about your college and career. Get guidance on course
              selection, entrance exams, scholarships, and career opportunities
              to ensure a successful academic journey and a bright professional
              future.
            </p>
            <div className=" absolute bottom-2 left-2">
              <Link
                href={"/news_updates"}
                className="py-1 flex w-fit items-center gap-2 text-sm font-sans px-3 bg-white text-[var(--active-color)]  hover:shadow-md hover:bg-transparent hover:text-white hover:shadow-white transition-all duration-200 ease-in-out rounded-md"
              >
                Get Started <FaArrowRightLong />
              </Link>
            </div>
          </div>
          <img
            loading="lazy"
            className=" hidden md:block size-44 "
            src="/what-we-provide/guide.png"
            alt="guideline"
          />
        </div>
      </div>
      <div className=" relative bg-[var(--active-color)] text-white flex flex-col justify-around p-3 rounded-xl ">
        <div className="flex gap-2">
          <div>
            <h3 className="flex gap-2 items-center text-lg font-sans font-semibold ">
              <GiTeacher />
              College Prediction
            </h3>
            <p className=" text-sm">
              Access a personalized prediction tool to analyze and discover the
              best colleges tailored to your preferences, academic scores, and
              career interests. Make informed decisions with AI-driven insights,
              ensuring the perfect match for your educational and professional
              goals.
            </p>
            <div className=" absolute bottom-2 left-2">
              <Link
                href={"/news_updates"}
                className="py-1 flex w-fit items-center gap-2 text-sm font-sans px-3 bg-white text-[var(--active-color)]  hover:shadow-md hover:bg-transparent hover:text-white hover:shadow-white transition-all duration-200 ease-in-out rounded-md"
              >
                Get Started <FaArrowRightLong />
              </Link>
            </div>
          </div>
          <img
            loading="lazy"
            className=" hidden md:block size-44 "
            src="/what-we-provide/predict.png"
            alt="predict"
          />
        </div>
      </div>
      <div className=" relative  bg-[var(--active-color)] text-white flex flex-col justify-around p-3 rounded-xl ">
        <div className="flex gap-2">
          <div>
            <h3 className="flex gap-2 items-center text-lg font-sans font-semibold ">
              <IoNewspaperOutline />
              News & Updates
            </h3>
            <p className=" text-sm">
              Stay informed with real-time updates on exams, admissions, and
              career trends, all at your fingertips. Get instant notifications,
              expert insights, and the latest news to help you stay ahead in
              your academic and professional journey.
            </p>
            <div className=" absolute bottom-2 left-2">
              <Link
                href={"/news_updates"}
                className="py-1 flex w-fit items-center gap-2 text-sm font-sans px-3 bg-white text-[var(--active-color)]  hover:shadow-md hover:bg-transparent hover:text-white hover:shadow-white transition-all duration-200 ease-in-out rounded-md"
              >
                Get Started <FaArrowRightLong />
              </Link>
            </div>
          </div>
          <img
            loading="lazy"
            className=" hidden md:block size-44 "
            src="/what-we-provide/update.png"
            alt="news and updates"
          />
        </div>
      </div>
      <div className="  relative bg-[var(--active-color)] text-white flex flex-col justify-around p-3 rounded-xl ">
        <div className="flex gap-2">
          <div>
            <h3 className="flex gap-2 items-center text-lg font-sans font-semibold ">
              <LuPartyPopper />
              Job Ready Courses
            </h3>
            <p className=" text-sm">
              Enhance your expertise with industry-focused courses tailored to
              equip you with practical skills, preparing you for real-world
              jobs. Gain hands-on experience and in-depth knowledge to excel in
              your career and stand out in competitive job markets.
            </p>
            <div className=" absolute bottom-2 left-2">
              <Link
                href={"/news_updates"}
                className="py-1 flex w-fit items-center gap-2 text-sm font-sans px-3 bg-white text-[var(--active-color)]  hover:shadow-md hover:bg-transparent hover:text-white hover:shadow-white transition-all duration-200 ease-in-out rounded-md"
              >
                Get Started <FaArrowRightLong />
              </Link>
            </div>
          </div>
          <img
            loading="lazy"
            className=" hidden md:block size-44 "
            src="/what-we-provide/job.png"
            alt="job ready courses"
          />
        </div>
      </div>
    </div>
  );
};

export default WhatWeProvide;
