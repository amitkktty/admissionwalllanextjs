"use client";
import dynamic from 'next/dynamic';

// Dynamically import components
const CollegeCard = dynamic(() => import('@/components/CollegeCard'));
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
const CollegeCardSlide = ({ object }) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768); 
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  return (
    <div data-aos="fade-up" className="relative">
      <Swiper
        navigation={{
          nextEl: ".custom1-next",
          prevEl: ".custom1-prev",
        }}
        // pagination={{ type: "bullets", clickable: true }}
        speed={1200}
        autoplay={
          isMobile
            ? false
            : { disableOnInteraction: false, pauseOnMouseEnter: true }
        }
        loop={true}
        spaceBetween={10}
        breakpoints={{
          768: {
            slidesPerView: 2,
            spaceBetween: 10,
          },
          1024: {
            slidesPerView: 3.5,
            spaceBetween: 20,
          },
          1536: {
            slidesPerView: 4.5,
            spaceBetween: 40,
          },
        }}
        modules={[Autoplay, Navigation, Pagination]}
      >
        <div data-aos="fade-up" className="px-5 mx-5">
          {object.map((college, index) => (
            <SwiperSlide key={index}>
              <CollegeCard object={college} />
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
          <button className="custom1-prev  h-12 w-12 m-2 shadow-lg flex active:bg-white justify-center items-center text-sm  md:text-md font-bold md:bg-white bg-[var(--lighter-bg-color)] text-[var(--active-color)] hover:bg-[var(--lighter-bg-color)] transition-all duration-200 ease-in-out rounded-full ml-1 ">
            <ChevronLeft />
          </button>
          <button className="custom1-next h-12 w-12 m-2 shadow-lg flex active:bg-white justify-center items-center text-sm  md:text-md font-bold md:bg-white bg-[var(--lighter-bg-color)] text-[var(--active-color)] hover:bg-[var(--lighter-bg-color)] transition-all duration-200 ease-in-out rounded-full mr-1 ">
            <ChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CollegeCardSlide;
