'use client'
import useAppStore from "@/Store/useAppStore";
import NumberTicker from "../ui/number-ticker";
import { useEffect } from "react";
import Link from "next/link";

const HeroSectionNumberShow = () => {
    const {fetchCount,collegeCount,courseCount,examCount} = useAppStore();
    
    useEffect(() => {
        if (!collegeCount || !courseCount || !examCount) {
          fetchCount();
        }
      }, []);
  return (
    <div className="grid grid-cols-3 mx-3 md:mx-0  md:w-full  gap-5">
      <Link href={'/colleges'} className="bg-[var(--bg-light-color)] border cursor-pointer hover:scale-95 transition-all duration-200 ease-in-out hover:opacity-80 text-center p-3 rounded-lg">
        <img
          src="/hero-section/College.png"
          alt="colleges"
          className="mx-auto mb-2"
        />
        <p>
          <NumberTicker
            value={parseInt(collegeCount)}
            className={"text-2xl font-bold text-white mr-2"}
          />
          <span>Colleges</span>
        </p>
      </Link>
      <Link href={'/courses'} className="bg-[var(--bg-light-color)] border cursor-pointer hover:scale-95 transition-all duration-200 ease-in-out hover:opacity-80 text-center p-3 rounded-lg">
        <img
          src="/hero-section/courses.png"
          alt="courses"
          className="mx-auto mb-2"
        />
        <p>
          <NumberTicker
            value={parseInt(courseCount)}
            className={"text-2xl font-bold  text-white mr-2"}
          />
          <span>Courses</span>
        </p>
      </Link>
      <Link href={'/exams'} className="bg-[var(--bg-light-color)] border cursor-pointer hover:scale-95 transition-all duration-200 ease-in-out hover:opacity-80 text-center p-3 rounded-lg">
        <img
          src="/hero-section/exam.png"
          alt="exam"
          className="mx-auto mb-2"
        />
        <p>
          <NumberTicker
            value={parseInt(examCount)}
            className={"text-2xl font-bold text-white mr-2"}
          />
          <span>Exams</span>
        </p>
      </Link>
    </div>
  );
};

export default HeroSectionNumberShow;
