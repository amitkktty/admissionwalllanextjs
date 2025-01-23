"use client";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { MdOutlineDateRange } from "react-icons/md";
import Link from "next/link";
import { IoTimerOutline } from "react-icons/io5";

const HeroBottomCarsouel = ({ object }) => {
  function formatDate(date, toReadable = true) {
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    if (toReadable) {
      const d = new Date(date);
      return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
    } else {
      const [day, month, year] = date.split(" ");
      return `${year}-${(months.indexOf(month) + 1)
        .toString()
        .padStart(2, "0")}-${day.padStart(2, "0")}`;
    }
  }

  return (
    <div className="relative">
      <Swiper
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        // pagination={{ type: "bullets", clickable: true }}
        speed={1500}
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
      
          {object.map((item, index) => (
            <SwiperSlide key={index} >
              <Link href={`/news_details/${item.id}`} className="flex my-2 border-b-4 border-[var(--active-color)]  cursor-pointer shadow-md bg-white rounded-lg items-center gap-2">
                <img
                  src={item.img}
                  alt={"trendingnews" + index}
                  className="h-[92px] aspect-square rounded-md"
                />

                <div className="text-xs font-[500] py-1 pr-2">
                  <p className="line-clamp-4 mb-1 ">{item.des}</p>
                  <p className="text-xs text-[var(--active-color)] flex justify-between items-center">
                    <span className="flex items-center gap-1"><IoTimerOutline />{item.time}</span>
                    <span className="flex items-center gap-1"><MdOutlineDateRange />{formatDate(item.date)}</span>
                  </p>
                </div>
              </Link>
            </SwiperSlide>
          ))}
      
      </Swiper>
      <div
        className={` md:absolute hidden md:block  ${
          object.length < 3 ? "" : "md:hidden"
        }${
          object.length < 1 ? "" : "hidden"
        } -mt-2 md:mt-0 w-[106%] h-0 top-[16%] left-[-3%] z-[1] `}
      >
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
