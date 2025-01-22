"use client";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { FaArrowLeft, FaArrowRight, FaLongArrowAltRight } from "react-icons/fa";
const ExamPreParationSlide = () => {
    const data = [
         {
            title: "aieee",
            img:'/exam-prep/aieee.png',
            des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "neet",
            img:'/exam-prep/neet.png',
            des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "aieee",
            img:'/exam-prep/aieee.png',
            des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "neet",
            img:'/exam-prep/neet.png',
            des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "aieee",
            img:'/exam-prep/aieee.png',
            des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "neet",
            img:'/exam-prep/neet.png',
            des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "aieee",
            img:'/exam-prep/aieee.png',
            des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "neet",
            img:'/exam-prep/neet.png',
            des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
      ];
     const object = data;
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
    {data.map((item, index) => (
        <SwiperSlide key={index}>
          <div className="bg-[#11235a3d] p-4 py-5 rounded-md h-full">
            <h3 className=" uppercase text-2xl font-raleway font-bold text-[var(--active-color)]">{item.title}</h3>
            <p className="text-sm line-clamp-6 font-sans">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Et perspiciatis consequatur magni! Est, similique impedit nam explicabo molestias laboriosam ducimus dolorum minus, amet sed quaerat? Dolor repellendus cupiditate quidem necessitatibus error, nam facilis? Nihil explicabo error ipsum doloribus eligendi totam quos vero labore ullam illum ducimus blanditiis, obcaecati eum dolorem quis odit molestias. Laudantium, amet repellendus! Odio, a! Sapiente nihil possimus beatae iusto sequi a amet repellat placeat repudiandae fugiat. Aut optio error laborum molestias, repudiandae assumenda maxime perspiciatis et doloremque sequi quo accusantium necessitatibus aspernatur cupiditate deleniti provident molestiae repellendus, consectetur hic harum in sint? Consequuntur earum totam reiciendis?</p>
            <div>
                <button className="flex mt-4 items-center justify-center font-semibold gap-2 text-sm bg-[var(--h-bg-color)] text-white hover:bg-[var(--active-color)] hover:scale-95  transition-all duration-200 ease-in-out px-3 py-1 rounded-lg">Join Now <FaLongArrowAltRight/></button>
            </div>
            <img src={item.img} alt="side img" className=" absolute  bottom-0 right-0 object-contain z-[-1] opacity-75 blur-[2px]" />
          </div>
        </SwiperSlide>
      ))}
    </div>
    
  </Swiper>
  <div className={`mb-5 w-[106%] h-0 top-[30%] -left-[3%] absolute z-[1] ${((object.length < 3)?'':'md:hidden') }${((object.length < 1)?'':'hidden')}`}>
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
  )
}

export default ExamPreParationSlide
