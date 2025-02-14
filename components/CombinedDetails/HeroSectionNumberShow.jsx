"use client";
import useAppStore from "@/Store/useAppStore";
import NumberTicker from "../ui/number-ticker";
import { LiaUniversitySolid } from "react-icons/lia";
import { useEffect } from "react";
import Link from "next/link";

const HeroSectionNumberShow = () => {
  const { universityCount, collegeCount, courseCount, examCount } = useAppStore();

  return (
    <div className="grid divide-x-2 md:divide-none bg-[#babbfc34] md:bg-transparent md:py-0 py-1 rounded-lg grid-cols-4 md:w-full  md:gap-3">
      <Link
      data-aos="fade-right"
      data-aos-delay="100"
        href={"/colleges"}
        className="md:bg-[var(--bg-light-color)]  cursor-pointer md:hover:scale-95 transition-all duration-200 ease-in-out md:hover:opacity-80 text-center md:p-3 md:rounded-xl"
      >
        <img
          src="/hero-section/College.png"
          alt="colleges"
          className="mx-auto mb-2 hidden md:block"
        />
        <p className="flex flex-col ">
          <NumberTicker
            value={parseInt(collegeCount)}
            className={"text-2xl font-bold text-white md:mr-2"}
          />
          <span>Colleges</span>
          
        </p>
      </Link>
      <Link
      data-aos="fade-right"
      data-aos-delay="200"
        href={"/universities"}
        className="md:bg-[var(--bg-light-color)] cursor-pointer md:hover:scale-95 transition-all duration-200 ease-in-out md:hover:opacity-80 text-center md:p-3 md:rounded-xl"
      >
        <div className=" hidden md:flex justify-center">
          <LiaUniversitySolid className="text-5xl" />
        </div>
        <p className="flex flex-col pl-1  ">
          <NumberTicker
            value={parseInt(universityCount)}
            className={"text-2xl font-bold text-white md:mr-2"}
          />
          <span className="text-[15px] md:text-md">Universities</span>
        </p>
      </Link>
      
      <Link
      data-aos="fade-right"
      data-aos-delay="300"
        href={"/courses"}
        
        className="md:bg-[var(--bg-light-color)]  cursor-pointer md:hover:scale-95 transition-all duration-200 ease-in-out md:hover:opacity-80 text-center md:p-3 md:rounded-xl"
      >
        <img
          src="/hero-section/courses.png"
          alt="courses"
          className="mx-auto hidden md:block mb-2"
        />
        <p className="flex flex-col ">
          <NumberTicker
            value={parseInt(courseCount)}
            className={"text-2xl font-bold  text-white md:mr-2"}
          />
          <span>Courses</span>
        </p>
      </Link>
      <Link
      data-aos="fade-right"
      data-aos-delay="400"
        href={"/exams"}
        className="md:bg-[var(--bg-light-color)]  cursor-pointer md:hover:scale-95 transition-all duration-200 ease-in-out md:hover:opacity-80 text-center md:p-3 md:rounded-xl"
      >
        <img src="/hero-section/exam.png" alt="exam" className="mx-auto hidden md:block mb-2" />
        <p className="flex flex-col ">
          <NumberTicker
            value={parseInt(examCount)}
            className={"text-2xl font-bold text-white md:mr-2"}
          />
          <span>Exams</span>
        </p>
      </Link>
      
    </div>
  );
};

export default HeroSectionNumberShow;
