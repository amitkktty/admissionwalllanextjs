import { formatString } from "@/app/helperFuncions";
import Link from "next/link";
import React from "react";
import { FaGraduationCap } from "react-icons/fa";
import { FaRegPenToSquare } from "react-icons/fa6";
import { RiStackFill } from "react-icons/ri";

const CountryListCard = ({ object }) => {
  return (
    <Link href={`/study-abroad/${object.id +'-' + formatString(object.name)}`} className=" flex gap-1 cursor-pointer transition-all duration-100 ease-in-out shadow-sm hover:shadow-md bg-[var(--lighter-bg-color)] rounded-md p-1">
      <img loading="lazy"
        className="p-1 object-cover size-16 rounded-md overflow-hidden"
        src="https://plus.unsplash.com/premium_photo-1674591172352-0af9308f0dac?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8ZmxhZ3xlbnwwfHwwfHx8MA%3D%3D"
        alt={object.name + "flag"}
      />
      <div>
        <h2 className="text-lg font-semibold">{object.name}</h2>
        <div className=" text-sm mt-3 flex  justify-between gap-3 items-center">
          <p title="Colleges" className=" flex gap-1 items-center">
            <FaGraduationCap />
            {object.colleges || 0}
          </p>
          <p title="Courses" className=" flex gap-1 items-center">
            <RiStackFill />
            {object.courses || 0}
          </p>
          <p title="Exams" className=" flex gap-1 items-center">
            <FaRegPenToSquare />
            {object.exams || 0}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default CountryListCard;
