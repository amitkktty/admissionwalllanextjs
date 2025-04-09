"use client";
import { useEffect, useRef, useState } from "react";

import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { ChevronLeft, ChevronRight } from "lucide-react";
import NewsCard from "../NewsCard";


async function fetchNewsCategories() {
  try {
    const full_url = `https://api.admissionwala.com/api/fetch-data-by-column?key=12321&table_name=tbl_news_category&columns=id,news_category as name`;

    const response = await fetch(full_url, { method: "GET" });

    if (!response.ok) {
      console.error(
        `Failed to fetch college news. Status: ${response.status}`
      );
      throw new Error("Failed to fetch college data");
    }

    const data = await response.json();
    
    return data.data;
  } catch (error) {
    console.error("Error fetching data:", error.message);
    return null;
  }
}

async function fetchNewsData(key) {
  try {
    const full_url = `https://api.admissionwala.com/api/college-course-exam-category-news?category_id=${key}`;

    const response = await fetch(full_url, { method: "GET" });

    if (!response.ok) {
      console.error(
        `Failed to fetch college news. Status: ${response.status}`
      );
      throw new Error("Failed to fetch college data");
    }

    const data = await response.json();
    console.log(data);
    return data.data || data || [];
    // console 
  } catch (error) {
    console.error("Error fetching data:", error.message);
    return null;
  }
}


const News = () => {
  const [newsCategory, setNewsCategory] = useState([]);
  const [selectedNewsCategory, setSelectedNewsCategory] = useState(null)
  const [newsList, setNewsList] = useState([]);

 
  useEffect(() => {
    const fetchNews = async () => {
      const news = await fetchNewsData(selectedNewsCategory);
      setNewsList(news);
    };
    fetchNews();
    // console.log('allcategory', newsCategory);
    // console.log('selectedcategory', selectedNewsCategory);
    // console.log('newsList', newsList);
  }, [selectedNewsCategory]);

  useEffect(() => {
    const fetchCategories = async () => {
      const categories = await fetchNewsCategories();
      if (categories.length > 0)  {
        setNewsCategory(
          categories
            .filter(c => c.name?.trim())
            .sort((a, b) => (a.name === "All" ? -1 : b.name === "All" ? 1 : 0))
        );
        
        
        setSelectedNewsCategory(categories.find(c => c.name === "All")?.id || categories[0]?.id);
        const news = await fetchNewsData(categories.find(c => c.name === "All")?.id || categories[0]?.id);
        setNewsList(news);
      }
    };
    fetchCategories();
  }, []);


  // if(true) return null;

  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  // Check if scrolling is needed
  useEffect(() => {

    const checkScroll = () => {
      if (scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        setCanScrollLeft(scrollLeft > 0);
        setCanScrollRight(scrollLeft < scrollWidth - clientWidth);
      }
    };
    checkScroll();
    scrollRef.current?.addEventListener("scroll", checkScroll);
    return () => scrollRef.current?.removeEventListener("scroll", checkScroll);
  }, [newsCategory]);

  // Scroll handler
  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 150; // Adjust scroll speed
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };


 
 

  return (
    <>
      <div data-aos="fade-up" className="relative flex items-center gap-3">
        {/* Left Scroll Button */}
        {canScrollLeft && (
          <button
            onClick={() => scroll("left")}
            className="p-2 bg-gray-200 rounded-full hover:bg-[var(--active-color)] hover:text-white text-[var(--activecolor)] active:scale-95"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        {/* Scrollable Categories */}
        <div
          ref={scrollRef}
          className="flex gap-3 overflow-auto scrollbar-hide items-center scroll-smooth"
        >
          {newsCategory.map((category, index) => (
            <button
              key={index}
              onClick={() => setSelectedNewsCategory(category.id)}
              className={`${
                selectedNewsCategory === category.id
                  ? "text-[var(--active-color)] font-semibold"
                  : "text-[var(--muted-color)] hover:before:w-full"
              } capitalize whitespace-nowrap relative text-sm md:text-md hover:text-[var(--active-color)] cursor-pointer before:absolute before:bottom-0 before:left-0 before:h-[2px] before:bg-[var(--active-color)] before:w-0 before:transition-all before:duration-300 before:ease-in-out`}
              disabled={selectedNewsCategory === category.id}
            >
              {category.name} News
            </button>
          ))}
        </div>

        {/* Right Scroll Button */}
        {canScrollRight && (
          <button
            onClick={() => scroll("right")}
            className="p-2 bg-gray-200 rounded-full hover:bg-gray-300 active:scale-90"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      <div data-aos="fade-up" data-aos-delay="100" className="relative mt-5">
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
              spaceBetween: 10,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            1280: {
              slidesPerView: 4,
              spaceBetween: 25,
            },
          }}
          modules={[Autoplay, Navigation, Pagination]}
        >
          <div className="px-5  mx-5">
            {newsList?.map((news, index) => (
              <SwiperSlide key={index}>
                <NewsCard object={news} />
              </SwiperSlide>
            ))}
          </div>
        </Swiper>
        {
          <div
            className={`md:absolute hidden md:block  mt-0 w-[106%] h-1 top-[35%] left-[-3%] z-[1] ${
              newsList.length < 3 ? "" : "md:hidden"
            }${newsList.length < 1 ? "" : "hidden"}`}
          >
            <div className="flex justify-center md:justify-between">
              <button className="custom3-prev  h-12 w-12 m-2 shadow-lg flex active:bg-white justify-center items-center text-sm  md:text-md font-bold md:bg-white bg-[var(--lighter-bg-color)] text-[var(--active-color)] hover:bg-[var(--lighter-bg-color)] transition-all duration-200 ease-in-out rounded-full ml-1 ">
                <ChevronLeft />
              </button>
              <button className="custom3-next h-12 w-12 m-2 shadow-lg flex active:bg-white justify-center items-center text-sm  md:text-md font-bold md:bg-white bg-[var(--lighter-bg-color)] text-[var(--active-color)] hover:bg-[var(--lighter-bg-color)] transition-all duration-200 ease-in-out rounded-full mr-1 ">
                <ChevronRight />
              </button>
            </div>
          </div>
        }
      </div>
    </>
  );
};

export default News;
