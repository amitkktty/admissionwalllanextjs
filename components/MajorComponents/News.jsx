"use client";
import React, { useEffect, useState } from "react";

import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { FaArrowLeft, FaArrowRight, FaLongArrowAltRight } from "react-icons/fa";
import NewsCard from "../NewsCard";
const News = ({ object }) => {
  const [newsCategory, setNewsCategory] = useState("today");
  const [newsList, setNewsList] = useState(
    object.filter((article) => article.category === newsCategory)
  );

  const uniqueCategories = [...new Set(object.map((item) => item.category))];
  uniqueCategories.sort((a, b) => (a === "today" ? -1 : b === "today" ? 1 : 0));

  const filterByCategory = (category) => {
    return object.filter((article) => article.category === category);
  };
  useEffect(() => {
    let news = [];
    news = filterByCategory(newsCategory);
    setNewsList(news);
  }, [newsCategory]);

  useEffect(() => {
    let news = [];
    if (uniqueCategories.includes("today")) {
      news = filterByCategory(newsCategory);
    } else {
      setNewsCategory(object[0].category);
      news = filterByCategory(object[0].category);
    }
    setNewsList(news);
  }, []);

  return (
    <>
      <div data-aos='fade-up' className="flex items-center gap-3">
        <button
          className={`text-[var(--active-color)] cursor-auto font-semibold capitalize whitespace-nowrap relative text-sm md:text-md hover:text-[var(--active-color)] before:absolute before:bottom-0 before:left-0 before:h-[2px] before:bg-[var(--active-color)]  before:w-0 before:transition-all before:duration-300 before:ease-in-out`}
        >
          {newsCategory} News
        </button>
        {uniqueCategories.length > 1 && (
          <div className="flex gap-3 scrollbar-hide overflow-auto items-center">
            {uniqueCategories.map(
              (category, index) =>
                newsCategory !== category && (
                  <button
                    key={index}
                    onClick={() => setNewsCategory(category)}
                    className={`${
                      newsCategory === category
                        ? " text-[var(--active-color)] font-semibold"
                        : "text-[var(--muted-color)] hover:before:w-full"
                    } capitalize whitespace-nowrap relative text-sm md:text-md hover:text-[var(--active-color)] before:absolute before:bottom-0 before:left-0 before:h-[2px] before:bg-[var(--active-color)]  before:w-0 before:transition-all before:duration-300 before:ease-in-out cursor-pointer `}
                    disabled={newsCategory === category}
                  >
                    {category} News
                  </button>
                )
            )}
          </div>
        )}
      </div>

      <div data-aos='fade-up' data-aos-delay='100' className="relative mt-5">
        <Swiper
          navigation={{
            nextEl: ".custom3-next",
            prevEl: ".custom3-prev",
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
              spaceBetween:10,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween:20,
            },
            1280: {
              slidesPerView: 4,
              spaceBetween:25,
            },
          }}
          modules={[Autoplay, Navigation, Pagination]}
        >
          <div className="px-5  mx-5">
            {newsList.map((news, index) => (
              <SwiperSlide key={index}>
                <NewsCard object={news} />
              </SwiperSlide>
            ))}
          </div>
        </Swiper>
        {
          <div
            className={`md:absolute mb-[4rem]  md:mt-0 w-[106%] h-1 top-[35%] left-[-3%] z-[1] ${
              object.length < 3 ? "" : "md:hidden"
            }${object.length < 1 ? "" : "hidden"}`}
          >
            <div className="flex justify-center md:justify-between">
              <button className="custom3-prev  h-12 w-12 m-2 shadow-lg flex active:bg-white justify-center items-center text-sm  md:text-md font-bold md:bg-white bg-[var(--lighter-bg-color)] text-[var(--active-color)] hover:bg-[var(--lighter-bg-color)] transition-all duration-200 ease-in-out rounded-full ml-1 ">
                <FaArrowLeft />
              </button>
              <button className="custom3-next h-12 w-12 m-2 shadow-lg flex active:bg-white justify-center items-center text-sm  md:text-md font-bold md:bg-white bg-[var(--lighter-bg-color)] text-[var(--active-color)] hover:bg-[var(--lighter-bg-color)] transition-all duration-200 ease-in-out rounded-full mr-1 ">
                <FaArrowRight />
              </button>
            </div>
          </div>
        }
      </div>
    </>
  );
};

export default News;
