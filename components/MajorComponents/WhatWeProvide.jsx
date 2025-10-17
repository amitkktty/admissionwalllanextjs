import { FaArrowRightLong } from "react-icons/fa6";
import { GiTeacher } from "react-icons/gi";
import { TbArrowGuideFilled } from "react-icons/tb";

import Link from "next/link";
import { IoNewspaperOutline } from "react-icons/io5";
import { LuPartyPopper } from "react-icons/lu";
const WhatWeProvide = () => {
  return (
    <div className="grid mt-3 md:grid-cols-2 gap-5 ">
      <div className=" relative  h-fit bg-[var(--active-color)] text-white p-3 rounded-md ">
        <div className="flex gap-2">
          <div>
            <h3 className="flex gap-2  text-sm items-center md:text-lg font-sans font-semibold ">
              <TbArrowGuideFilled />
              Counselling Guideline
            </h3>
            <p className="  text-xs mt-2 md:text-sm">
              Get expert counselling step-by-step to make informed decisions
              about your college and career.
            </p>
            <div className=" absolute bottom-2 left-2">
              <Link
                href={"/news"}
                className="py-1 flex group w-fit items-center gap-2 text-sm font-sans px-3 bg-white text-[var(--active-color)]  transition-all duration-200 ease-in-out rounded-md"
              >
                Get Started{" "}
                <span className="transition-all duration-200 ease-in-out md:-ml-4 md:opacity-0 group-hover:ml-0 group-hover:opacity-100">
                  <FaArrowRightLong />
                </span>
              </Link>
            </div>
          </div>
          <img
            loading="lazy"
            className="  size-36  bg-[#ffffff10]  md:bg-transparent  p-2 md:p-0 rounded-md"
            src="/what-we-provide/guide.png"
            alt="guideline"
          />
        </div>
      </div>

      <div className=" relative  h-fit bg-[var(--active-color)] text-white p-3 rounded-md ">
        <div className="flex gap-2">
          <div>
            <h3 className="flex gap-2  text-sm items-center md:text-lg font-sans font-semibold ">
              <GiTeacher />
              College Prediction
            </h3>
            <p className="  text-xs mt-2 md:text-sm">
              Get a personalized prediction tool to analyse the best colleges
              based on your preferences, scores, and interests.
            </p>
            <div className=" absolute bottom-2 left-2">
              <Link
                href={"/news"}
                className="py-1 flex group w-fit items-center gap-2 text-sm font-sans px-3 bg-white text-[var(--active-color)]  transition-all duration-200 ease-in-out rounded-md"
              >
                Get Started{" "}
                <span className="transition-all duration-200 ease-in-out md:-ml-4 md:opacity-0 group-hover:ml-0 group-hover:opacity-100">
                  <FaArrowRightLong />
                </span>
              </Link>
            </div>
          </div>
          <img
            loading="lazy"
            className="  size-36  bg-[#ffffff10]  md:bg-transparent  p-2 md:p-0 rounded-md"
            src="/what-we-provide/predict.png"
            alt="predict"
          />
        </div>
      </div>

      <div className=" relative  h-fit bg-[var(--active-color)] text-white p-3 rounded-md ">
        <div className="flex gap-2">
          <div>
            <h3 className="flex gap-2  text-sm items-center md:text-lg font-sans font-semibold ">
              <IoNewspaperOutline />
              News & Updates
            </h3>
            <p className="  text-xs mt-2 md:text-sm">
              Stay informed with our real-time updates on your exams,
              admissions, and career trends at your fingertips
            </p>{" "}
            <div className=" absolute bottom-2 left-2">
              <Link
                href={"/news"}
                className="py-1 flex group w-fit items-center gap-2 text-sm font-sans px-3 bg-white text-[var(--active-color)]  transition-all duration-200 ease-in-out rounded-md"
              >
                Get Started{" "}
                <span className="transition-all duration-200 ease-in-out md:-ml-4 md:opacity-0 group-hover:ml-0 group-hover:opacity-100">
                  <FaArrowRightLong />
                </span>
              </Link>
            </div>
          </div>
          <img
            loading="lazy"
            className="  size-36  bg-[#ffffff10]  md:bg-transparent  p-2 md:p-0 rounded-md"
            src="/what-we-provide/update.png"
            alt="news and updates"
          />
        </div>
      </div>

      <div className=" relative  h-fit bg-[var(--active-color)] text-white p-3 rounded-md ">
        <div className="flex gap-2">
          <div>
            <h3 className="flex gap-2  text-sm items-center md:text-lg font-sans font-semibold ">
              <LuPartyPopper />
              Job Ready Courses
            </h3>
            <p className="  text-xs mt-2 md:text-sm">
              Sharpen your skills with industry-focused courses designed for
              real-world jobs
            </p>
            <div className=" absolute bottom-2 left-2">
              <Link
                href={"/news"}
                className="py-1 flex group w-fit items-center gap-2 text-sm font-sans px-3 bg-white text-[var(--active-color)]  transition-all duration-200 ease-in-out rounded-md"
              >
                Get Started{" "}
                <span className="transition-all duration-200 ease-in-out md:-ml-4 md:opacity-0 group-hover:ml-0 group-hover:opacity-100">
                  <FaArrowRightLong />
                </span>
              </Link>
            </div>
          </div>
          <img
            loading="lazy"
            className="  size-36  bg-[#ffffff10]  md:bg-transparent  p-2 md:p-0 rounded-md"
            src="/what-we-provide/job.png"
            alt="job ready courses"
          />
        </div>
      </div>
    </div>
  );
};

export default WhatWeProvide;
