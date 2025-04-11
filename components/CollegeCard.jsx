"use client";
import { Bookmark, ChevronRight, MapPin, Pin } from "lucide-react";
import { FaStar } from "react-icons/fa";
import MoreDropDownMenu from "./MoreDropDownMenu";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { formatString, removeDoubleQuotes } from "@/app/helperFuncions";
import { Handle } from "vaul";
import useAppStore from "@/Store/useAppStore";

const CollegeCard = ({ object }) => {
  const image_base_url = process.env.NEXT_PUBLIC_IMAGE_URL;
  const {setIsCompareOpen} = useAppStore()
  // let fee = parseInt(object.fee);

  // if (fee < 100000) {
  //   fee = `${(fee / 1000).toFixed(1)}K`;
  // }else{
  //   fee = `${(fee / 100000).toFixed(1)} Lac`;
  // }

  const handleCompare = () => {
    setIsCompareOpen(true)
  };
 

  return (
    <div
      className=" bg-[var(--lighter-bg-color)] my-3 hover:shadow-md rounded-lg overflow-hidden  transition-all duration-200 ease-in-out group min-w-[300px]  "
    >
      <div className="top-section aspect-[2/1]  w-full overflow-hidden relative">
        <img loading="lazy"
          src={`${removeDoubleQuotes(object.banner)}`}
          alt={object.college_name}
          className="absolute object-cover group-hover:scale-110 transition-all duration-200 ease-in-out top-0 left-0 h-full w-full z-[1]"
        />
        <div className=" absolute flex items-end h-full bg-[#0000006e] z-[2] top-0 left-0 text-white w-full ">
          <Link
            href={`/college/${object.id + "-" + formatString(object.popular_name)}`}
          >
            <div className="flex gap-3 p-3  ">
              <img loading="lazy"
                src={`${removeDoubleQuotes(object.logo)}`}
                alt={object.college_name + "logo"}
                className=" aspect-square size-[45px] object-cover  rounded-xl"
              />
              <div>
                <p className="   text-sm leading-4">
                  {object.popular_name}
                </p>
                <div className="flex justify-between items-start -ml-2 mt-1 mr-3 ">
                  <p className="text-[12px] justify-center whitespace-nowrap items-center flex">
                    <MapPin className="h-3" />
                    {object.city_name}
                  </p>
                  <p className="text-[10px]   mt-1  uppercase justify-center flex">
                    <Bookmark className="h-3 " />
                    <span className=" whitespace-nowrap -mt-[2px]">
                      {removeDoubleQuotes(object.approved_by)}
                    </span>
                  </p>
                  <p className="text-[12px]   justify-center items-center flex">
                    <Pin className="h-3" />
                    {object.established_year}
                  </p>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </div>
      <div className="bottom-section mt-2 relative ">
        <span className="text-sm font-semibold   text-[var(--active-color)] px-4">
          Popular Course :
        </span>
        <div className="  text-sm  flex justify-between px-4">
          <h4 className=" text-xs  whitespace-nowrap">
            {object.popular_courses &&
              removeDoubleQuotes(object.popular_courses)}
            {!removeDoubleQuotes(object.popular_courses) &&
              removeDoubleQuotes(object.courses[0].course_name)}
            <div className={`inline-block course-num `}>
              <button
       
                className={`outline-none pl-1 text-[14px] font-bold  border-none font-sans text-[var(--active-color)] cursor-pointer`}
              >
                {" "}
                +{object.courses && object.courses.length + ' more'}
              </button>
              <div
                
                className={`max-h-[150px] course-num-dropdown overflow-hidden  px-2 py-2 rounded-md bottom-2 top-9 right-2  left-2 bg-white border shadow-lg absolute`}
              >
                <ul className="  max-h-[140px] pr-2 overflow-auto">
                  {object.courses &&
                    object.courses.map((item, index) => (
                      <Link
                        href={`/course/${
                          item.id + "-" + formatString(item.course_name)
                        }`}
                        key={index}
                        className="hover:underline hover:font-semibold text-[var(--active-color)]"
                      >
                        <li className=" text-wrap mb-1 text-sm  cursor-pointer ">
                          {removeDoubleQuotes(item.course_name)}
                        </li>
                      </Link>
                    ))}
                </ul>
              </div>
            </div>
            {/* <MoreDropDownMenu object={object.course_names} /> */}
          </h4>
          <p className="flex text-md gap-1 justify-center items-center">
            <FaStar className="text-yellow-500 text-md" />
            {object.rating || 5}/10
          </p>
        </div>
        <div className=" mt-2  font-sans pb-2 text-xs flex justify-between px-4">
          <h4 className="text-[var(--active-color)] font-semibold">
          <span className=" text-xs text-black capitalize">
              {removeDoubleQuotes(object.fee_duration || "1st Yr Fees")}
            </span>
            {" "}{removeDoubleQuotes(object.fee || 50000)}
            
          </h4>
          <p className="flex gap-1 justify-center items-center font-[500]  text-[var(--muted-color)]">
            <span className="text-[var(--active-color)] ">
              {object.reviewCount || 200}
            </span>
            <span className="text-xs">Reviews</span>
          </p>
        </div>
        {/* <hr /> */}
        {/* <p className="py-1 px-2 text-[var(--muted-color)] font-[500] text-xs line-clamp-1 font-sans">{object.description}</p> */}
        <hr />
        <Link
          href={`/college/${
            object.id + "-" + formatString(object.popular_name)
          }?active=CourseFee`}
        >
          <p className="px-2 py-2 hover:bg-white hover:text-[var(--active-color)]  text-xs cursor-pointer p-1 flex  justify-between">
            <span className="">View All Courses & Fees</span>
            <span>
              <ChevronRight absoluteStrokeWidth className="h-5" />
            </span>
          </p>
        </Link>
        <hr />
        <p className="px-2 py-2 hover:bg-white hover:text-[var(--active-color)]  text-xs cursor-pointer p-1 flex  justify-between">
          <span>Download Brochure</span>
          <span>
            <ChevronRight absoluteStrokeWidth className="h-5" />
          </span>
        </p>
        <hr />
        <p onClick={handleCompare} className="px-2 py-2 hover:bg-white hover:text-[var(--active-color)]  text-xs cursor-pointer p-1 flex  justify-between">
          <span>Compare</span>
          <span>
            <ChevronRight absoluteStrokeWidth className="h-5" />
          </span>
        </p>
      </div>
    </div>
  );
};

export default CollegeCard;
