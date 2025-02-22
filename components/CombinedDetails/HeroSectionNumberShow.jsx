"use client";
import useAppStore from "@/Store/useAppStore";
import NumberTicker from "../ui/number-ticker";
import { LiaUniversitySolid } from "react-icons/lia";
import { useEffect } from "react";
import Link from "next/link";

const HeroSectionNumberShow = () => {
  const { universityCount, collegeCount, courseCount, examCount } = useAppStore();

  return (
    <div className="flex justify-center md:justify-normal items-center gap-[2px] md:gap-2 flex-wrap divide-x h-5 md:h-full overflow-hidden  md:divide-x-2 bg-transparent  md:py-1">
      <Link
      data-aos="fade-right"
      data-aos-delay="100"
        href={"/colleges"}
        className=" hover:underline  cursor-pointer transition-all duration-200 ease-in-out  text-center"
      >
        
        <p className="flex gap-1 items-center ">
          <NumberTicker
            value={parseInt(collegeCount)}
            className={"text-sm  font-semibold text-white"}
          />
          <span className="text-xs"><span className="text-sm md:inline hidden font-semibold">+</span> Colleges</span>
          
        </p>
      </Link>
      <Link
      data-aos="fade-right"
      data-aos-delay="200"
        href={"/universities"}
        className="pl-2hover:underline   cursor-pointer transition-all duration-200 ease-in-out  text-center"
      >
        
        <p className="flex gap-1 pl-1 md:pl-2 items-center ">
          <NumberTicker
            value={parseInt(universityCount)}
            className={"text-sm  font-semibold text-white"}
          />
          <span className="text-xs"><span className="text-sm md:inline hidden font-semibold">+</span> Universities</span>
          
        </p>
      </Link>
      <Link
      data-aos="fade-right"
      data-aos-delay="300"
        href={"/courses"}
        className="pl-2 hover:underline   cursor-pointer transition-all duration-200 ease-in-out  text-center"
      >
        
        <p className="flex gap-1 items-center ">
          <NumberTicker
            value={parseInt(courseCount)}
            className={"text-sm  font-semibold text-white"}
          />
          <span className="text-xs"><span className="text-sm md:inline hidden font-semibold">+</span> Courses</span>
          
        </p>
      </Link>
      <Link
      data-aos="fade-right"
      data-aos-delay="400"
        href={"/exams"}
        className="pl-2 hover:underline  cursor-pointer transition-all duration-200 ease-in-out  text-center"
      >
        
        <p className="flex gap-1 items-center ">
          <NumberTicker
            value={parseInt(examCount)}
            className={"text-sm  font-semibold text-white"}
          />
          <span className="text-xs"><span className="text-sm md:inline hidden font-semibold">+</span> Exams</span>
          
        </p>
      </Link>
      
    </div>
  );
};

export default HeroSectionNumberShow;
