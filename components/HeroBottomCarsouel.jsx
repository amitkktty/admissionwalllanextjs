"use client";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const HeroBottomCarsouel = ({ object }) => {
  return (
    <div className="relative">
      <Swiper
      navigation={{
        nextEl: ".custom-next",
        prevEl: ".custom-prev",
      }}
      // pagination={{ type: "bullets", clickable: true }}
      speed={1000}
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
      }}
      modules={[Autoplay, Navigation, Pagination]}
      
    >
      <div className="px-5 mx-5">
      {object.map((item, index) => (
        <SwiperSlide key={index}>
          <div className="flex my-2 border-b-4 border-[var(--active-color)] cursor-pointer shadow-md bg-white p-3 rounded-lg items-center gap-3">
            <div className="h-[60px]  w-[44px] flex justify-center items-center rounded-full px-3 py-2 text-center bg-white">
              <div className="bg-[var(--active-color)] h-7 w-7 p-2 flex items-center justify-center font-semibold rounded-full text-white">
                {item.num > 9 ? '': '0'}{item.num}
              </div>
            </div>
            <p className="line-clamp-3 text-[var(--active-color)] text-sm font-[400]">
              {" "}
              {item.des}{" "}
            </p>
          </div>
        </SwiperSlide>
      ))}
      </div>
      
    </Swiper>
    <div className={` md:absolute hidden md:block ${((object.length < 3)?'':'md:hidden') }${((object.length < 1)?'':'hidden')} -mt-2 md:mt-0 w-[106%] h-0 top-[12%] left-[-3%] z-[1] `}>
        <div className="flex justify-center md:justify-between">
        <button className="custom-prev  h-12 w-12 m-2 shadow-lg flex active:bg-white justify-center items-center text-sm  md:text-md font-bold md:bg-white bg-[var(--lighter-bg-color)] text-[var(--active-color)] hover:bg-[var(--lighter-bg-color)] transition-all duration-200 ease-in-out rounded-full ml-1 ">
          <FaArrowLeft />
        </button>
        <button className="custom-next h-12 w-12 m-2 shadow-lg flex active:bg-white justify-center items-center text-sm  md:text-md font-bold md:bg-white bg-[var(--lighter-bg-color)] text-[var(--active-color)] hover:bg-[var(--lighter-bg-color)] transition-all duration-200 ease-in-out rounded-full mr-1 ">
          <FaArrowRight />
        </button>
        </div>
      </div>
    </div>
  );
};

export default HeroBottomCarsouel;
