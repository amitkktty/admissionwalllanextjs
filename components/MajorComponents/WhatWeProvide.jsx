import React from "react";

import { TbArrowGuideFilled } from "react-icons/tb";
import { FaArrowRightLong } from "react-icons/fa6";
import { MagicCard } from "../ui/magic-card";
const WhatWeProvide = () => {
  return (
    <div className="grid mt-3 md:grid-cols-2 gap-5 ">
      <MagicCard gradientColor={"#c8c2f0"}>
        <div className=" max-w-full max-h-full h-[233px] flex flex-col justify-around border px-4 rounded-xl ">
          <div>
            <h3 className="flex gap-2 items-center text-lg font-sans font-semibold text-[var(--active-color)]">
              <TbArrowGuideFilled />
              Counselling Guideline
            </h3>
            <p className="text-[var(--muted-color)]">
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip exea commodo con
            </p>
          </div>
          <div>
            <button className="py-2 flex items-center gap-2 text-white text-[16px] font-sans px-3 bg-[var(--h-bg-color)] hover:bg-[var(--active-color)]  hover:scale-95 transition-all duration-200 ease-in-out rounded-full">
              Get Started <FaArrowRightLong />
            </button>
          </div>
        </div>
      </MagicCard>
      <MagicCard gradientColor={"#c8c2f0"}>
        <div className="max-w-full max-h-full h-[233px] flex flex-col justify-around border px-4 rounded-xl ">
          <div>
            <h3 className="flex gap-2 items-center text-lg font-sans font-semibold text-[var(--active-color)]">
              <TbArrowGuideFilled />
              Counselling Guideline
            </h3>
            <p className="text-[var(--muted-color)]">
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip exea commodo con
            </p>
          </div>
          <div>
          <button className="py-2 flex items-center gap-2 text-white text-[16px] font-sans px-3 bg-[var(--h-bg-color)] hover:bg-[var(--active-color)]  hover:scale-95 transition-all duration-200 ease-in-out rounded-full">
              Get Started <FaArrowRightLong />
            </button>
          </div>
        </div>
      </MagicCard>
      <MagicCard gradientColor={"#c8c2f0"}>
        <div className="max-w-full max-h-full h-[233px] flex flex-col justify-around border px-4 rounded-xl ">
          <div>
            <h3 className="flex gap-2 items-center text-lg font-sans font-semibold text-[var(--active-color)]">
              <TbArrowGuideFilled />
              Counselling Guideline
            </h3>
            <p className="text-[var(--muted-color)]">
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip exea commodo con
            </p>
          </div>
          <div>
          <button className="py-2 flex items-center gap-2 text-white text-[16px] font-sans px-3 bg-[var(--h-bg-color)] hover:bg-[var(--active-color)]  hover:scale-95 transition-all duration-200 ease-in-out rounded-full">
              Get Started <FaArrowRightLong />
            </button>
          </div>
        </div>
      </MagicCard>
      <MagicCard gradientColor={"#c8c2f0"}>
        <div className="max-w-full max-h-full h-[233px] flex flex-col justify-around border px-4 rounded-xl ">
          <div>
            <h3 className="flex gap-2 items-center text-lg font-sans font-semibold text-[var(--active-color)]">
              <TbArrowGuideFilled />
              Counselling Guideline
            </h3>
            <p className="text-[var(--muted-color)]">
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip exea commodo con
            </p>
          </div>
          <div>
          <button className="py-2 flex items-center gap-2 text-white text-[16px] font-sans px-3 bg-[var(--h-bg-color)] hover:bg-[var(--active-color)]  hover:scale-95 transition-all duration-200 ease-in-out rounded-full">
              Get Started <FaArrowRightLong />
            </button>
          </div>
        </div>
      </MagicCard>
    </div>
  );
};

export default WhatWeProvide;
