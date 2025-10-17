"use client";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { ChevronLeft, ChevronRight } from "lucide-react";
import UniversityCardStudyAbroad from "../UniversityCardStudyAbroad";

const UniversityAbroadSlide = ({ object }) => {
  return (
    <div className="relative">
      <Swiper
        navigation={{
          nextEl: ".custom1u-next",
          prevEl: ".custom1u-prev",
        }}
        // pagination={{ type: "bullets", clickable: true }}
        speed={1200}
        autoplay={{
          disableOnInteraction: false,
          pauseOnMouseEnter: true, // Pauses autoplay on hover
        }}
        loop={true}
        spaceBetween={10}
        breakpoints={{
          768: {
            slidesPerView: 2,
            spaceBetween: 10,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 20,
          },
          1536: {
            slidesPerView: 4,
            spaceBetween:25,
          },
        }}
        modules={[Autoplay, Navigation, Pagination]}
      >
        <div className="px-5 mx-5">
          {object.map((university, index) => (
            <SwiperSlide key={index}>
           <UniversityCardStudyAbroad key={index} object={university}/>
            </SwiperSlide>
          ))}
        </div>
      </Swiper>
      <div
        className={`md:absolute hidden md:block   ${
          object.length < 3 ? "" : "md:hidden"
        }${
          object.length < 1 ? "" : "hidden"
        } -mt-2 md:mt-0 w-[106%] h-1 top-[35%] left-[-3%] z-[1]`}
      >
        <div className="flex justify-center md:justify-between">
          <button className="custom1u-prev  h-12 w-12 m-2 shadow-lg flex active:bg-white justify-center items-center text-sm  md:text-md font-bold md:bg-white bg-[var(--lighter-bg-color)] text-[var(--active-color)] hover:bg-[var(--lighter-bg-color)] transition-all duration-200 ease-in-out rounded-full ml-1 ">
            <ChevronLeft />
          </button>
          <button className="custom1u-next h-12 w-12 m-2 shadow-lg flex active:bg-white justify-center items-center text-sm  md:text-md font-bold md:bg-white bg-[var(--lighter-bg-color)] text-[var(--active-color)] hover:bg-[var(--lighter-bg-color)] transition-all duration-200 ease-in-out rounded-full mr-1 ">
            <ChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default UniversityAbroadSlide;




