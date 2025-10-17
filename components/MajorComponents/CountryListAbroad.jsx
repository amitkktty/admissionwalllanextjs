import React from "react";
import CountryListCard from "../CoutryListCard";

const countryList = [
    {
      id: 1,
      name: "United States",
      flag: "🇺🇸",
      colleges: 200,
      courses: 180,
      exams: 50,
    },
    {
      id: 17,
      name: "Ireland",
      flag: "🇮🇪",
      colleges: 65,
      courses: 75,
      exams: 30,
    },
    {
      id: 24,
      name: "South Africa",
      flag: "🇿🇦",
      colleges: 85,
      courses: 95,
      exams: 30,
    },
    {
      id: 25,
      name: "Malaysia",
      flag: "🇲🇾",
      colleges: 80,
      courses: 90,
      exams: 30,
    },
    {
      id: 26,
      name: "Thailand",
      flag: "🇹🇭",
      colleges: 70,
      courses: 80,
      exams: 30,
    },
    {
      id: 27,
      name: "UAE",
      flag: "🇦🇪",
      colleges: 60,
      courses: 70,
      exams: 30,
    },
    {
      id: 28,
      name: "Turkey",
      flag: "🇹🇷",
      colleges: 100,
      courses: 110,
      exams: 32,
    },
    {
      id: 29,
      name: "Argentina",
      flag: "🇦🇷",
      colleges: 75,
      courses: 85,
      exams: 30,
    },
    {
      id: 30,
      name: "Indonesia",
      flag: "🇮🇩",
      colleges: 65,
      courses: 75,
      exams: 30,
    }
  ];
  

const CountryListAbroad = () => {
  return (
    <div className=" both-side-padding !container mb-5 mx-auto">
        <h1 className=" text-center text-lg md:text-3xl font-semibold my-3 md:my-5">Country to <span className="text-[var(--active-color)]">Study In Abroad!</span></h1>
      <div className=" grid md:grid-cols-3 gap-5">
        {countryList.map((county, index) => (
          <CountryListCard key={index} object={county} />
        ))}
      </div>
    </div>
  );
};

export default CountryListAbroad;
