"use client";
import useAppStore from "@/Store/useAppStore";
import NumberTicker from "../ui/number-ticker";
import { LiaUniversitySolid } from "react-icons/lia";
import { useEffect } from "react";
import Link from "next/link";

const HeroSectionNumberShow = () => {
  const { universityCount, collegeCount, courseCount, examCount } = useAppStore();

  return (
    <div className="flex justify-between md:justify-normal px-2 md:px-0 md:gap-2 divide-x-2 bg-[#babbfc34] md:bg-transparent  py-1 rounded-lg">
      <Link
      data-aos="fade-right"
      data-aos-delay="100"
        href={"/colleges"}
        className=" md:hover:underline  cursor-pointer transition-all duration-200 ease-in-out  text-center"
      >
        
        <p className="flex flex-col md:flex-row md:gap-1 md:items-center ">
          <NumberTicker
            value={parseInt(collegeCount)}
            className={"text-sm  font-semibold text-white"}
          />
          <span className="text-xs"><span className="text-sm hidden md:inline font-semibold">+</span> Colleges</span>
          
        </p>
      </Link>
      <Link
      data-aos="fade-right"
      data-aos-delay="200"
        href={"/universities"}
        className="pl-2 md:hover:underline   cursor-pointer transition-all duration-200 ease-in-out  text-center"
      >
        
        <p className="flex pr-2 flex-col md:flex-row md:gap-1 md:items-center ">
          <NumberTicker
            value={parseInt(universityCount)}
            className={"text-sm  font-semibold text-white"}
          />
          <span className="text-xs"><span className="text-sm hidden md:inline font-semibold">+</span> Universities</span>
          
        </p>
      </Link>
      <Link
      data-aos="fade-right"
      data-aos-delay="300"
        href={"/courses"}
        className="pl-2 md:hover:underline   cursor-pointer transition-all duration-200 ease-in-out  text-center"
      >
        
        <p className="flex flex-col md:flex-row md:gap-1 md:items-center ">
          <NumberTicker
            value={parseInt(courseCount)}
            className={"text-sm  font-semibold text-white"}
          />
          <span className="text-xs"><span className="text-sm hidden md:inline font-semibold">+</span> Courses</span>
          
        </p>
      </Link>
      <Link
      data-aos="fade-right"
      data-aos-delay="400"
        href={"/exams"}
        className="pl-2 md:hover:underline  cursor-pointer transition-all duration-200 ease-in-out  text-center"
      >
        
        <p className="flex flex-col md:flex-row md:gap-1 md:items-center ">
          <NumberTicker
            value={parseInt(examCount)}
            className={"text-sm  font-semibold text-white"}
          />
          <span className="text-xs"><span className="text-sm hidden md:inline font-semibold">+</span> Exams</span>
          
        </p>
      </Link>
      
    </div>
  );
};

export default HeroSectionNumberShow;
