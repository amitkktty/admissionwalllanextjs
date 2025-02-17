import React from "react";
import Marquee from "../ui/marquee";
import PopularCity from "../PopularCity";

const PopularCitySlide = async () => {
  async function fetchCityData() {
    const frontend_url = process.env.NEXT_PUBLIC_FRONTEND_URL;
    try {
      const full_url = `${frontend_url}/api/cities/top_cities`;

      const response = await fetch(full_url, { method: "GET" });

      if (!response.ok) {
        console.error(
          `Failed to fetch college data. Status: ${response.status}`
        );
        throw new Error("Failed to fetch college data");
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching data:", error.message);
      return null;
    }
  }
  const data = await fetchCityData();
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
