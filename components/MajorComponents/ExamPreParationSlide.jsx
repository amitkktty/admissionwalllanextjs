"use client";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { FaArrowLeft, FaArrowRight, FaLongArrowAltRight } from "react-icons/fa";
import useAppStore from "@/Store/useAppStore";
const ExamPreParationSlide = () => {
  const { topExams } = useAppStore();
  // const data = [
  //      {
  //         title: "aieee",
  //         img:'/exam-prep/aieee.png',
  //         des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  //       },
  //       {
  //         title: "neet",
  //         img:'/exam-prep/neet.png',
  //         des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  //       },
  //       {
  //         title: "aieee",
  //         img:'/exam-prep/aieee.png',
  //         des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  //       },
  //       {
  //         title: "neet",
  //         img:'/exam-prep/neet.png',
  //         des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  //       },
  //       {
  //         title: "aieee",
  //         img:'/exam-prep/aieee.png',
  //         des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  //       },
  //       {
  //         title: "neet",
  //         img:'/exam-prep/neet.png',
  //         des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  //       },
  //       {
  //         title: "aieee",
  //         img:'/exam-prep/aieee.png',
  //         des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  //       },
  //       {
  //         title: "neet",
  //         img:'/exam-prep/neet.png',
  //         des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  //       },
  //   ];
  const object = topExams;
  return (
    <div className=" relative">
      <Swiper
        navigation={{
          nextEl: ".custom2-next",
          prevEl: ".custom2-prev",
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
        }}
        modules={[Autoplay, Navigation, Pagination]}
      >
        <div className="px-5  mx-5">
          {topExams.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="bg-[#11235a3d] h-[200px] relative p-4 py-5 rounded-md ">
                <h3 className=" uppercase text-2xl font-raleway font-bold text-[var(--active-color)]">
                  {item.exam_name}
                </h3>
                <p className="text-sm line-clamp-6 font-sans">
                  {item.long_description
                    ? item.long_description
                    : item.short_description}
                </p>
                <div>
                  <button className="flex  absolute bottom-2 items-center justify-center font-semibold gap-2 text-sm bg-[var(--h-bg-color)] text-white hover:bg-[var(--active-color)] hover:scale-95  transition-all duration-200 ease-in-out px-3 py-1 rounded-lg">
                    Join Now <FaLongArrowAltRight />
                  </button>
                </div>
                <img
                  src={`/exam-prep/${index%2 === 0?'neet':'aieee'}.png`}
                  alt="side img"
                  className=" absolute  bottom-0 right-0 object-contain z-[-1] opacity-75 blur-[2px]"
                />
              </div>
            </SwiperSlide>
          ))}
        </div>
      </Swiper>
      <div
        className={`mb-5 w-[106%] h-0 top-[30%] -left-[3%] absolute z-[1] ${
          topExams.length < 3 ? "" : "md:hidden"
        }${topExams.length < 1 ? "" : "hidden"}`}
      >
        <div className="flex justify-center md:justify-between">
          <button className="custom2-prev  h-12 w-12 m-2 shadow-lg flex active:bg-white justify-center items-center text-sm  md:text-md font-bold md:bg-white bg-[var(--lighter-bg-color)] text-[var(--active-color)] hover:bg-[var(--lighter-bg-color)] transition-all duration-200 ease-in-out rounded-full ml-1 ">
            <FaArrowLeft />
          </button>
          <button className="custom2-next h-12 w-12 m-2 shadow-lg flex active:bg-white justify-center items-center text-sm  md:text-md font-bold md:bg-white bg-[var(--lighter-bg-color)] text-[var(--active-color)] hover:bg-[var(--lighter-bg-color)] transition-all duration-200 ease-in-out rounded-full mr-1 ">
            <FaArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExamPreParationSlide;
