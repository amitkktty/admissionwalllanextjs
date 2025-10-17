import React from "react";
import Marquee from "../ui/marquee";
import PopularCity from "../PopularCity";
import { getRequest } from "@/app/helperFuncions";

const PopularCitySlide = async () => {
 
  const data = await getRequest("/location/city/top");
  if (!data) return null;
   const time = data.length*5
  return (
    <Marquee data-aos='fade-up' pauseOnHover className={`[--duration:20s] gap-1`}>
      {data.map((city, index) => (
        <PopularCity key={index} object={city} />
      ))}
    </Marquee>
  );
};

export default PopularCitySlide;
