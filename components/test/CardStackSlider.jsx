"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";
import { Button } from "@/components/ui/button";

const cards = [
  { id: 1, title: "Card 1", color: "bg-red-500" },
  { id: 2, title: "Card 2", color: "bg-blue-500" },
  { id: 3, title: "Card 3", color: "bg-green-500" },
  { id: 4, title: "Card 4", color: "bg-yellow-500" },
];

const CardStackSlider = () => {
  return (
    <div className="w-full mx-auto">
      <Swiper
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={"auto"}
        loop={true}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        navigation={false}
        coverflowEffect={{
          rotate: 10,
          stretch: 0,
          depth: 100,
          modifier: 2.5,
          slideShadows: false,
        }}
        modules={[EffectCoverflow, Autoplay, Navigation]}
        className="w-full h-80"
      >
        {cards.map((card) => (
          <SwiperSlide
            key={card.id}
            className={`flex justify-center items-center w-96 h-40 text-white text-xl font-bold shadow-lg rounded-2xl rounded-tl-[50%] rounded-br-[50%]  ${card.color}`}
          >
            {card.title}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CardStackSlider;
