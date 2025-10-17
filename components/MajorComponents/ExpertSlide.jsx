"use client";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { ChevronLeft, ChevronRight } from "lucide-react";
import OurExpertCard from "../OurExpertCard";


const experts = [
  {
    id: 1,
    name: "Amit Kumar",
    img: "https://images.unsplash.com/photo-1557862921-37829c790f19?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aW5kaWFuJTIwdGVhY2hlcnxlbnwwfHwwfHx8MA%3D%3D",
    experience: 5,
    description:
      "Expert in academic counseling, guiding students toward successful applications.",
  },
  {
    id: 2,
    name: "Priya Sharma",
    img: "https://plus.unsplash.com/premium_photo-1682089854123-740310ebad43?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8aW5kaWFuJTIwdGVhY2hlcnxlbnwwfHwwfHx8MA%3D%3D",
    experience: 8,
    description:
      "Specializes in scholarship opportunities and personal statement refinement.",
  },
  {
    id: 3,
    name: "Rajesh Gupta",
    img: "https://media.istockphoto.com/id/1330084984/photo/portrait-of-indian-male-teacher-outside-of-library.jpg?s=612x612&w=0&k=20&c=Oe90Wxrwp20lvxempbnf8mvzqtWAcX40oZ4Egbkf61I=",
    experience: 10,
    description:
      "Experienced in graduate school applications, interview coaching, and strategy.",
  },
  {
    id: 4,
    name: "Sneha Desai",
    img: "https://media.istockphoto.com/id/1367498582/photo/indian-teacher-stock-photo.jpg?s=612x612&w=0&k=20&c=mVC_e-kpK0DPwrVg0e8ST7w6eBiAs9bMG7uGEGnfN_o=",
    experience: 6,
    description:
      "Guides students applying to medical schools with entrance exam strategies.",
  },
];
const ExpertSlide = () => {
  return (
    <div data-aos='fade-up' className="relative">
      <Swiper
        navigation={{
          nextEl: ".custom1e-next",
          prevEl: ".custom1e-prev",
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
            slidesPerView: 3,
            spaceBetween: 10,
          },
          1024: {
            slidesPerView: 4,
            spaceBetween: 20,
          },
          1536: {
            slidesPerView: 4,
            spaceBetween: 30,
          },
        }}
        modules={[Autoplay, Navigation, Pagination]}
      >
        <div className="px-5 mx-5">
          {experts.map((expert, index) => (
            <SwiperSlide key={index}>
              <OurExpertCard object={expert}/>
            </SwiperSlide>
          ))}
        </div>
      </Swiper>
      <div
        className={`md:absolute hidden md:block  ${
          experts.length < 3 ? "" : "md:hidden"
        }${
          experts.length < 1 ? "" : "hidden"
        } -mt-2 md:mt-0 w-[106%] h-1 top-[35%] left-[-3%] z-[1]`}
      >
        <div className="flex justify-center md:justify-between">
          <button className="custom1e-prev  h-12 w-12 m-2 shadow-lg flex active:bg-white justify-center items-center text-sm  md:text-md font-bold md:bg-white bg-[var(--lighter-bg-color)] text-[var(--active-color)] hover:bg-[var(--lighter-bg-color)] transition-all duration-200 ease-in-out rounded-full ml-1 ">
            <ChevronLeft />
          </button>
          <button className="custom1e-next h-12 w-12 m-2 shadow-lg flex active:bg-white justify-center items-center text-sm  md:text-md font-bold md:bg-white bg-[var(--lighter-bg-color)] text-[var(--active-color)] hover:bg-[var(--lighter-bg-color)] transition-all duration-200 ease-in-out rounded-full mr-1 ">
            <ChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExpertSlide;
