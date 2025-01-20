"use client";

import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { FaArrowLeft, FaArrowRight, FaEye } from "react-icons/fa";
import { IoIosTimer } from "react-icons/io";
import { GoDownload } from "react-icons/go";
const PreviousExamPaperSlider = ({ object }) => {
  return (
    <div className="flex mt-3 hide-scroll overflow-x-auto w-full gap-2">
      {
        object.map((exam,index) => 
          <div key={index} className="min-w-[200px] bg-[var(--college-card-bg-color)] rounded-lg border px-2 py-3">
        {exam.isNew && (
          <p className=" float-end -mt-2 -mr-1 bg-green-600 text-white text-xs px-3 py-[2px] font-semibold rounded-full">
            New
          </p>
        )}
        <h2 className="font-bold text-[var(--active-color)]">{exam.name}</h2>
        <p className="text-sm text-[var(--muted-color)] mt-1 flex gap-1 items-center">
          {" "}
          <IoIosTimer /> {exam.date}
        </p>
        <div className="flex justify-between">
           <button className="px-3 mt-2 py-1 flex gap-1 items-center text-xs border rounded-full border-[var(--active-color)] text--[var(--active-color)] hover:bg-[var(--active-color)] hover:text-white">
           <FaEye /> View
          </button>
          <button className="px-3 mt-2 py-1 flex gap-1 items-center text-xs border rounded-full border-[var(--active-color)] text--[var(--active-color)] hover:bg-[var(--active-color)] hover:text-white">
            <GoDownload /> Download
          </button>

        </div>
      </div>
      )}
    </div>
  );
};

export default PreviousExamPaperSlider;
