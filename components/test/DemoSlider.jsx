"use client"; // <===== REQUIRED

import React from "react";

// Swiper components, modules and styles
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import SliderButton from "./SliderButton";

// Our custom button component

const DemoSlider = () => {
    const data = [
        {
          "id": 1,
          "title": "ARE AWESOME",
          "tagline": "NEXTJS 13 & SWIPER SLIDER",
          "image": "/image1.jpg",
          "buttons": [
            {
              "id": 1,
              "text": "Roberto Nickson",
              "link": "https://www.pexels.com/@rpnickson/",
              "type": "btn-dark btn-circle"
            }
          ]
        },
        {
          "id": 2,
          "title": "GIVE IT A SHOOT",
          "tagline": "IF YOU LIKE IT",
          "image": "/image2.jpg",
          "buttons": [
            {
              "id": 1,
              "text": "Julia M Cameron",
              "link": "https://www.pexels.com/@julia-m-cameron/",
              "type": "btn-dark btn-circle"
            }
          ]
        },
        {
            "id": 1,
            "title": "ARE AWESOME",
            "tagline": "NEXTJS 13 & SWIPER SLIDER",
            "image": "/image1.jpg",
            "buttons": [
              {
                "id": 1,
                "text": "Roberto Nickson",
                "link": "https://www.pexels.com/@rpnickson/",
                "type": "btn-dark btn-circle"
              }
            ]
          },
          {
            "id": 2,
            "title": "GIVE IT A SHOOT",
            "tagline": "IF YOU LIKE IT",
            "image": "/image2.jpg",
            "buttons": [
              {
                "id": 1,
                "text": "Julia M Cameron",
                "link": "https://www.pexels.com/@julia-m-cameron/",
                "type": "btn-dark btn-circle"
              }
            ]
          },
          {
            "id": 1,
            "title": "ARE AWESOME",
            "tagline": "NEXTJS 13 & SWIPER SLIDER",
            "image": "/image1.jpg",
            "buttons": [
              {
                "id": 1,
                "text": "Roberto Nickson",
                "link": "https://www.pexels.com/@rpnickson/",
                "type": "btn-dark btn-circle"
              }
            ]
          },
          {
            "id": 2,
            "title": "GIVE IT A SHOOT",
            "tagline": "IF YOU LIKE IT",
            "image": "/image2.jpg",
            "buttons": [
              {
                "id": 1,
                "text": "Julia M Cameron",
                "link": "https://www.pexels.com/@julia-m-cameron/",
                "type": "btn-dark btn-circle"
              }
            ]
          },
          {
            "id": 1,
            "title": "ARE AWESOME",
            "tagline": "NEXTJS 13 & SWIPER SLIDER",
            "image": "/image1.jpg",
            "buttons": [
              {
                "id": 1,
                "text": "Roberto Nickson",
                "link": "https://www.pexels.com/@rpnickson/",
                "type": "btn-dark btn-circle"
              }
            ]
          },
          {
            "id": 2,
            "title": "GIVE IT A SHOOT",
            "tagline": "IF YOU LIKE IT",
            "image": "/image2.jpg",
            "buttons": [
              {
                "id": 1,
                "text": "Julia M Cameron",
                "link": "https://www.pexels.com/@julia-m-cameron/",
                "type": "btn-dark btn-circle"
              }
            ]
          }
      ]
      
    return (
      <section className="">
        <div className=" h-screen">
          <ul className="h-full w-full">
            <Swiper
              navigation
              pagination={{ type: "bullets", clickable: true }}
            //   speed={1000}
              autoplay={true}
              loop={true}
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
              {data.map(({ id, image, tagline, title, buttons }) => (
                <SwiperSlide key={id}>
                  <div
                    className="h-full w-full absolute left-0 top-0"
                    style={{
                      background: `url(${image}) center center / cover scroll no-repeat`,
                    }}
                  ></div>
                  <div className="h-full w-full absolute left-0 top-0 bg-black opacity-20"></div>
                  <div className="relative z-10 h-full flex items-center justify-center">
                    <div className="text-center">
                      {tagline && (
                        <p className="text-md sm:text-xl lg:text-3xl font-semibold text-white">
                          {tagline}
                        </p>
                      )}
                      <p className="text-3xl sm:text-6xl lg:text-8xl font-bold text-white">
                        {title}
                      </p>
                      {buttons.length > 0 ? (
                        <p className=" bg-gray-800  mt-[200px] inline-block px-9 py-2 rounded-full text-white ">
                          <SliderButton buttons={buttons} />
                        </p>
                      ) : null}
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </ul>
        </div>
      </section>
    );
  };

export default DemoSlider
