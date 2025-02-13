"use client";
import useAppStore from "@/Store/useAppStore";
import NumberTicker from "../ui/number-ticker";
import Link from "next/link";
import { useEffect } from "react";
import { RiGraduationCapLine } from "react-icons/ri";

const AboutCounterAndVideoSection = () => {
  const { fetchCount, universityCount, collegeCount, courseCount, examCount } =
    useAppStore();
  useEffect(() => {
    if (!universityCount || !collegeCount || !courseCount || !examCount) {
      fetchCount();
    }
  }, []);
  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 border divide-y divide-x">
        <div className="flex justify-center items-center flex-col p-5 ">
          <RiGraduationCapLine className="text-5xl" />
          <NumberTicker
            value={parseInt(collegeCount)}
            className={"text-2xl font-bold"}
          />
          <p>Colleges</p>
        </div>
        <div className="flex justify-center items-center flex-col p-5 ">
          <RiGraduationCapLine className="text-5xl" />
          <NumberTicker
            value={parseInt(collegeCount)}
            className={"text-2xl font-bold"}
          />
          <p>Colleges</p>
        </div>
        <div className="flex justify-center items-center flex-col p-5 ">
          <RiGraduationCapLine className="text-5xl" />
          <NumberTicker
            value={parseInt('2252555')}
            className={"text-2xl font-bold"}
          />
          <p>Colleges</p>
        </div>
        <div className="flex justify-center items-center flex-col p-5 ">
          <RiGraduationCapLine className="text-5xl" />
          <NumberTicker
            value={parseInt(collegeCount)}
            className={"text-2xl font-bold"}
          />
          <p>Colleges</p>
        </div>
        
      </div>
    </>
  );
};

export default AboutCounterAndVideoSection;
