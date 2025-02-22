"use client";
import useAppStore from "@/Store/useAppStore";
import NumberTicker from "../ui/number-ticker";
import Link from "next/link";
import { useEffect } from "react";
import { RiGraduationCapLine } from "react-icons/ri";
import ReactPlayer from "react-player";
import { FiBookOpen } from "react-icons/fi";
import { TfiWrite } from "react-icons/tfi";
import { HiMiniUserGroup } from "react-icons/hi2";

const AboutCounterAndVideoSection = () => {
  const { universityCount, collegeCount, courseCount, examCount } =
    useAppStore();
  const visitCount = 586955;

  return (
    <>
      <div
        data-aos="fade-up"
        className="grid grid-cols-2 bg-white rounded-md md:grid-cols-4 border divide-y divide-x"
      >
        <Link
          data-aos="fade-right"
          data-aos-delay="100"
          href={"/colleges"}
          className="flex hover:bg-[var(--college-card-bg-color)] cursor-pointer justify-center items-center flex-col p-5 "
        >
          <RiGraduationCapLine className="text-5xl" />
          <NumberTicker
            value={parseInt(collegeCount)}
            className={"text-2xl font-bold"}
          />
          <p className="uppercase font-semibold text-sm mt-2  text-[var(--muted-color)]">
            Colleges
          </p>
        </Link>
        <Link
          data-aos="fade-right"
          data-aos-delay="200"
          href={"/courses"}
          className="flex hover:bg-[var(--college-card-bg-color)] cursor-pointer justify-center items-center flex-col p-5 "
        >
          <FiBookOpen className="text-5xl" />
          <NumberTicker
            value={parseInt(courseCount)}
            className={"text-2xl font-bold"}
          />
          <p className="uppercase font-semibold text-sm mt-2  text-[var(--muted-color)]">
            courses
          </p>
        </Link>
        <Link
          data-aos="fade-right"
          data-aos-delay="300"
          href={"/exams"}
          className="flex hover:bg-[var(--college-card-bg-color)] cursor-pointer justify-center items-center flex-col p-5 "
        >
          <TfiWrite className="text-5xl" />
          <NumberTicker
            value={parseInt(examCount)}
            className={"text-2xl font-bold"}
          />
          <p className="uppercase font-semibold text-sm mt-2  text-[var(--muted-color)]">
            exams
          </p>
        </Link>
        <Link
          data-aos="fade-right"
          data-aos-delay="400"
          href={"/"}
          className="flex hover:bg-[var(--college-card-bg-color)] cursor-pointer justify-center items-center flex-col p-5 "
        >
          <HiMiniUserGroup className="text-5xl" />
          <NumberTicker
            value={parseInt(visitCount)}
            className={"text-2xl font-bold"}
          />
          <p className="uppercase font-semibold text-sm mt-2  text-[var(--muted-color)]">
            monthly visitors
          </p>
        </Link>
      </div>
      <div
        data-aos="fade-up"
        className="h-[350px] bg-[var(--muted-color)] rounded-md overflow-hidden mt-5"
      >
        <ReactPlayer
          width="100%"
          height="100%"
          url={`https://youtu.be/UTky8eipUhA?si=JIkmwyLhQzUcbbIc`}
          config={{
            youtube: {
              playerVars: { showinfo: 1 },
              rel: 0,
            },
          }}
          light={
            <img
              src="https://images.unsplash.com/photo-1525921429624-479b6a26d84d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29sbGVnZXxlbnwwfHwwfHx8MA%3D%3D"
              className="size-full object-cover"
              alt="Thumbnail"
            />
          }
          controls
        />
      </div>
    </>
  );
};

export default AboutCounterAndVideoSection;
