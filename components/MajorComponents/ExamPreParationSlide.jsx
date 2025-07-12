"use client";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { formatString } from "@/app/helperFuncions";
import useAppStore from "@/Store/useAppStore";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { FaLongArrowAltRight } from "react-icons/fa";
const ExamPreParationSlide = () => {
  const { topExams } = useAppStore();

  return (
    <div className=" relative">
      <Swiper
        navigation={{
          nextEl: ".custom21-next",
          prevEl: ".custom21-prev",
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
            spaceBetween: 20,
          },
          1080: {
            slidesPerView: 2.5,
            spaceBetween: 20,
          },
          1536: {
            slidesPerView: 3.5,
            spaceBetween: 30,
          },
        }}
        modules={[Autoplay, Navigation, Pagination]}
      >
        <div className="px-5  mx-5">
          {topExams.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white flex items-center md:items-start  h-full relative p-2 pb-10 rounded-md ">
                <div>
                  <Link
                    href={`/exams/${
                      item.slug
                        ? item.slug
                        : item.id + "-" + formatString(item.exam_name)
                    }`}
                    className="hover:underline uppercase text-2xl font-raleway font-bold text-[var(--active-color)]"
                  >
                    {item.short_name}
                  </Link>
                  <p className="text-sm line-clamp-6 font-sans">
                    {item.long_description
                      ? item.long_description
                      : item.short_description}
                  </p>
                  <div>
                    <Link
                      href={`/exams/${
                        item.slug
                          ? item.slug
                          : item.id + "-" + formatString(item.exam_name)
                      }`}
                      className="flex  absolute bottom-2 items-center justify-center font-semibold gap-2 text-sm bg-[var(--h-bg-color)] text-white hover:bg-[var(--active-color)] hover:scale-95  transition-all duration-200 ease-in-out px-3 py-1 rounded-lg"
                    >
                      Join Now <FaLongArrowAltRight />
                    </Link>
                  </div>
                </div>
                <img
                  src={`/exam-prep/${index % 2 === 0 ? "neet" : "aieee"}.png`}
                  alt="side img"
                  loading="lazy"
                  className="  size-36 object-contain  bg-[#a09efc80]  md:bg-transparent  p-2 md:p-0 rounded-md"
                />
              </div>
            </SwiperSlide>
          ))}
        </div>
      </Swiper>
      <div
        className={` w-[106%] h-0 md:top-[35%] hidden md:block bottom-10 -left-[3%] absolute z-[1] ${
          topExams.length < 3 ? "" : "md:hidden"
        }${topExams.length < 1 ? "" : "hidden"}`}
      >
        <div className="flex justify-center md:justify-between">
          <button className="custom21-prev  h-12 w-12 m-2 shadow-lg flex active:bg-white justify-center items-center text-sm  md:text-md font-bold md:bg-white bg-[var(--lighter-bg-color)] text-[var(--active-color)] hover:bg-[var(--lighter-bg-color)] transition-all duration-200 ease-in-out rounded-full ml-1 ">
            <ChevronLeft />
          </button>
          <button className="custom21-next h-12 w-12 m-2 shadow-lg flex active:bg-white justify-center items-center text-sm  md:text-md font-bold md:bg-white bg-[var(--lighter-bg-color)] text-[var(--active-color)] hover:bg-[var(--lighter-bg-color)] transition-all duration-200 ease-in-out rounded-full mr-1 ">
            <ChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExamPreParationSlide;
