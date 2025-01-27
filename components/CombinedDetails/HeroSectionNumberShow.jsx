"use client";
import useAppStore from "@/Store/useAppStore";
import NumberTicker from "../ui/number-ticker";
import { LiaUniversitySolid } from "react-icons/lia";
import { useEffect } from "react";
import Link from "next/link";

const HeroSectionNumberShow = () => {
  const { fetchCount,universityCount, collegeCount, courseCount, examCount } = useAppStore();

  useEffect(() => {
    if (!universityCount || !collegeCount || !courseCount || !examCount) {
      fetchCount();
    }
  }, []);
  return (
    <div className="grid md:grid-cols-4 grid-cols-2 mb-5 mx-3 md:mx-0  md:w-full  gap-3">
      <Link
        href={"/universities"}
        className="bg-[var(--bg-light-color)]  cursor-pointer hover:scale-95 transition-all duration-200 ease-in-out hover:opacity-80 text-center p-3 rounded-xl"
      >
        <div className=" flex justify-center">
          <LiaUniversitySolid className="text-5xl" />
        </div>
        <p className="flex flex-col ">
          <NumberTicker
            value={parseInt(universityCount)}
            className={"text-2xl font-bold text-white mr-2"}
          />
          <span>Universities</span>
        </p>
      </Link>
      <Link
        href={"/colleges"}
        className="bg-[var(--bg-light-color)]  cursor-pointer hover:scale-95 transition-all duration-200 ease-in-out hover:opacity-80 text-center p-3 rounded-xl"
      >
        <img
          src="/hero-section/College.png"
          alt="colleges"
          className="mx-auto mb-2"
        />
        <p className="flex flex-col ">
          <NumberTicker
            value={parseInt(collegeCount)}
            className={"text-2xl font-bold text-white mr-2"}
          />
          <span>Colleges</span>
        </p>
      </Link>
      <Link
        href={"/courses"}
        className="bg-[var(--bg-light-color)]  cursor-pointer hover:scale-95 transition-all duration-200 ease-in-out hover:opacity-80 text-center p-3 rounded-xl"
      >
        <img
          src="/hero-section/courses.png"
          alt="courses"
          className="mx-auto mb-2"
        />
        <p className="flex flex-col ">
          <NumberTicker
            value={parseInt(courseCount)}
            className={"text-2xl font-bold  text-white mr-2"}
          />
          <span>Courses</span>
        </p>
      </Link>
      <Link
        href={"/exams"}
        className="bg-[var(--bg-light-color)]  cursor-pointer hover:scale-95 transition-all duration-200 ease-in-out hover:opacity-80 text-center p-3 rounded-xl"
      >
        <img src="/hero-section/exam.png" alt="exam" className="mx-auto mb-2" />
        <p className="flex flex-col ">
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
