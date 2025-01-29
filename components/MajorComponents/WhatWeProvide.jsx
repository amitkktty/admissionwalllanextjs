import React from "react";

import { TbArrowGuideFilled } from "react-icons/tb";
import { FaArrowRightLong } from "react-icons/fa6";
import { GiTeacher } from "react-icons/gi";

import { MagicCard } from "../ui/magic-card";
import { IoNewspaperOutline } from "react-icons/io5";
import { MdOutlineTipsAndUpdates } from "react-icons/md";
const WhatWeProvide = () => {
  return (
    <div className="grid mt-3 md:grid-cols-2 gap-5 ">
      <div className="  bg-[var(--lighter-bg-color)] flex flex-col justify-around p-3 rounded-xl ">
        <div>
          <h3 className="flex gap-2 items-center text-lg font-sans font-semibold text-[var(--active-color)]">
            <TbArrowGuideFilled />
            Counselling Guideline
          </h3>
          <p className="text-[var(--muted-color)] text-sm">
            Counselling provides professional support to individuals facing
            personal, emotional, or academic challenges. This guideline focuses
            on creating a safe and supportive environment where clients can
            express their concerns, explore solutions, and develop coping
            strategies. Key elements include trust, active listening,
            confidentiality, and cultural sensitivity. The aim is to promote
            mental well-being and personal growth through effective
            communication and guidance.
          </p>
        </div>
        <div className="mt-2">
          <button className="py-1 flex items-center gap-2 text-white text-sm font-sans px-3 bg-[var(--h-bg-color)] hover:bg-[var(--active-color)]  hover:scale-95 transition-all duration-200 ease-in-out rounded-md">
            Get Started <FaArrowRightLong />
          </button>
        </div>
      </div>
      <div className="  bg-[var(--lighter-bg-color)] flex flex-col justify-around p-3 rounded-xl ">
        <div>
          <h3 className="flex gap-2 items-center text-lg font-sans font-semibold text-[var(--active-color)]">
            <GiTeacher />
            College Prediction
          </h3>
          <p className="text-[var(--muted-color)] text-sm">
            College prediction uses data and algorithms to forecast a student’s
            likelihood of being accepted into a specific college or university.
            This process considers factors such as academic performance,
            extracurricular activities, standardized test scores, and
            application trends. By analyzing historical data and admissions
            patterns, students can gain insights into their chances of
            acceptance, helping them make informed decisions about which
            colleges to apply to. The goal is to assist students in
            understanding their strengths and improving their application
            strategy.
          </p>
        </div>
        <div className="mt-2">
          <button className="py-1 flex items-center gap-2 text-white text-sm font-sans px-3 bg-[var(--h-bg-color)] hover:bg-[var(--active-color)]  hover:scale-95 transition-all duration-200 ease-in-out rounded-md">
            Get Started <FaArrowRightLong />
          </button>
        </div>
      </div>
      <div className="  bg-[var(--lighter-bg-color)] flex flex-col justify-around p-3 rounded-xl ">
        <div>
          <h3 className="flex gap-2 items-center text-lg font-sans font-semibold text-[var(--active-color)]">
            <IoNewspaperOutline />
            News & Updates
          </h3>
          <p className="text-[var(--muted-color)] text-sm">
            News and Updates provide the latest information on events,
            developments, and trends relevant to a specific topic, organization,
            or community. This section keeps readers informed about important
            changes, announcements, and upcoming events, ensuring they stay
            up-to-date with timely and relevant content. Whether it&apos;s about
            industry advancements, academic news, or local happenings, News and
            Updates deliver essential insights to keep everyone in the loop.
          </p>
        </div>
        <div className="mt-2">
          <button className="py-1 flex items-center gap-2 text-white text-sm font-sans px-3 bg-[var(--h-bg-color)] hover:bg-[var(--active-color)]  hover:scale-95 transition-all duration-200 ease-in-out rounded-md">
            Get Started <FaArrowRightLong />
          </button>
        </div>
      </div>
      <div className="  bg-[var(--lighter-bg-color)] flex flex-col justify-around p-3 rounded-xl ">
        <div>
          <h3 className="flex gap-2 items-center text-lg font-sans font-semibold text-[var(--active-color)]">
            <MdOutlineTipsAndUpdates />
            Tips and Advice
          </h3>
          <p className="text-[var(--muted-color)] text-sm">
            Tips and Advice offer practical guidance and helpful strategies to
            navigate various challenges and improve outcomes. Whether it&apos;s
            academic success, career growth, or personal development, this
            section provides expert recommendations, actionable steps, and
            useful resources. Designed to empower readers with knowledge, Tips
            and Advice help individuals make informed decisions and achieve
            their goals more effectively.
          </p>
        </div>
        <div className="mt-2">
          <button className="py-1 flex items-center gap-2 text-white text-sm font-sans px-3 bg-[var(--h-bg-color)] hover:bg-[var(--active-color)]  hover:scale-95 transition-all duration-200 ease-in-out rounded-md">
            Get Started <FaArrowRightLong />
          </button>
        </div>
      </div>
    </div>
  );
};

export default WhatWeProvide;
