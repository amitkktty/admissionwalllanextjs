"use client";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { formatDateTime } from "@/app/helperFuncions";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { IoTimerOutline } from "react-icons/io5";

const HeroBottomCarsouel = ({ object }) => {
  const imageUrl = process.env.NEXT_PUBLIC_IMAGE_URL;

  return (
    <div className="relative h-[100px]">
      <div className="top-0 size-full absolute z-10">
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
              spaceBetween: 10,
            },
            1530: {
              slidesPerView: 4,
              spaceBetween: 20,
            },
          }}
          modules={[Autoplay, Navigation, Pagination]}
        >
          {object.map((item, index) => (
            <SwiperSlide key={index}>
              <Link
                href={`/news/${item.slug || item.id}`}
                className="flex p-3 border-b-4 border-[var(--active-color)]  cursor-pointer shadow-md bg-white rounded-lg items-center gap-2"
              >
                <img
                  src={imageUrl + "/" + item.image}
                  alt={"trendingnews" + index}
                  className="h-[67px] w-[55px] rounded-md"
                />

                <div className="text-xs font-[500]">
                  <p
                    className="line-clamp-2 "
                    dangerouslySetInnerHTML={{ __html: item.shortDesc }}
                  />

                  {/* <div className=" mt-1 flex justify-between items-center font-semibold">
                    <p >
                    By:-{" "}
                    <Link href={`/news?author=${item.authorInfo?.slug}`} className="text-[var(--active-color)] hover:underline">
                      {item.authorInfo?.name}
                    </Link>
                  </p>
                    <p>
                      Category:{" "}
                      <Link
                        href={`/news?category=${item.category}`}
                        className="text-[var(--active-color)] hover:underline"
                      >
                        {item.category}
                      </Link>
                    </p>
                  </div> */}
                  <p className="text-xs mt-2 text-[var(--active-color)] flex justify-between items-center">
                    <p>
                      <Link
                        href={`/news?category=${item.category}`}
                        className="text-[var(--active-color)] hover:underline"
                      >
                        {item.category}
                      </Link>
                    </p>
                    <span className="flex items-center gap-1">
                      <IoTimerOutline />
                      {formatDateTime(item.pubDate)}
                    </span>
                    {/* <span className="flex items-center gap-1">
                      <MdOutlineDateRange />
                      
                    </span> */}
                  </p>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div
        className={` md:absolute hidden md:block  ${
          object.length < 3 ? "" : "md:hidden"
        }${
          object.length < 1 ? "" : "hidden"
        } -mt-2 md:mt-0 w-[108%] h-0 top-[15%] left-[-4%] z-[1] `}
      >
        <div className="flex justify-center md:justify-between">
          <button className="custom-prev  h-12 w-12 m-2 shadow-lg flex active:bg-white justify-center items-center text-sm  md:text-md font-bold md:bg-white bg-[var(--lighter-bg-color)] text-[var(--active-color)] hover:bg-[var(--lighter-bg-color)] transition-all duration-200 ease-in-out rounded-full ml-1 ">
            <ChevronLeft />
          </button>
          <button className="custom-next h-12 w-12 m-2 shadow-lg flex active:bg-white justify-center items-center text-sm  md:text-md font-bold md:bg-white bg-[var(--lighter-bg-color)] text-[var(--active-color)] hover:bg-[var(--lighter-bg-color)] transition-all duration-200 ease-in-out rounded-full mr-1 ">
            <ChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroBottomCarsouel;
