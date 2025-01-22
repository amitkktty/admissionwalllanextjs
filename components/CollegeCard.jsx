"use client";
import { Bookmark, ChevronRight, MapPin, Pin } from "lucide-react";
import { FaStar } from "react-icons/fa";
import MoreDropDownMenu from "./MoreDropDownMenu";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const CollegeCard = ({ object }) => {
  console.log("CollegeCard", object);

  const image_base_url = process.env.NEXT_PUBLIC_IMAGE_URL;
  // let fee = parseInt(object.fee);

  // if (fee < 100000) {
  //   fee = `${(fee / 1000).toFixed(1)}K`;
  // }else{
  //   fee = `${(fee / 100000).toFixed(1)} Lac`;
  // }

  function removeDoubleQuotes(input) {
    if (!input) return "";
    const strInput = String(input);
    if (strInput.includes('"')) return strInput.replace(/"/g, "");
    return strInput;
  }

  const [open, setOpen] = useState(false);
  const refUL = useRef(null);
  const handleClickOutsided = (event) => {
    if (refUL.current && !refUL.current.contains(event.target) && open) {
      setOpen(false);
    }
  };

  return (
    <div
      onClick={handleClickOutsided}
      className=" bg-white my-3 border  rounded-lg overflow-hidden shadow-md hover:shadow-none transition-all duration-200 ease-in-out group min-w-[300px]  "
    >
      <div className="top-section h-[200px] w-full overflow-hidden relative">
        <img
          src={`${image_base_url + object.banner}`}
          alt={object.college_name}
          className="absolute object-cover group-hover:scale-110 transition-all duration-200 ease-in-out top-0 left-0 h-full w-full z-[1]"
        />
        <div className=" absolute flex items-end h-full bg-[#0000006e] z-[2] top-0 left-0 text-white w-full ">
          <Link
            href={`/college_details/${object.id + "-" + object.popular_name}`}
          >
            <div className="flex gap-3 p-3  ">
              <img
                src={`${image_base_url + object.logo}`}
                alt={object.college_name + "logo"}
                className="w-[43px] object-cover h-[39px] rounded-xl"
              />
              <div>
                <p className=" font-raleway font-semibold text-sm leading-4">
                  {object.popular_name}
                </p>
                <div className="flex justify-between items-start -ml-2 mt-1 mr-3 ">
                  <p className="text-[12px] justify-center whitespace-nowrap items-center flex">
                    <MapPin className="h-3" />
                    {object.city_name}
                  </p>
                  <p className="text-[10px]  font-raleway mt-1 font-bold uppercase justify-center flex">
                    <Bookmark className="h-3 " />
                    <span className=" whitespace-nowrap -mt-[2px]">
                      {removeDoubleQuotes(object.approved_by)}
                    </span>
                  </p>
                  <p className="text-[12px] font-semibold  justify-center items-center flex">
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
        <span className="text-sm font-raleway font-bold text-[var(--active-color)] px-4">
          Popular Course :-
        </span>
        <div className="font-bold font-raleway text-sm  flex justify-between px-4">
          <h4 className=" text-xs font-semibold whitespace-nowrap">
            {object.popular_courses &&
              removeDoubleQuotes(object.popular_courses)}
            {!removeDoubleQuotes(object.popular_courses) &&
              removeDoubleQuotes(object.courses[0].course_name)}
            <div className={`inline-block course-num `}>
              <button
                onClick={() => setOpen(!open)}
                className={`outline-none pl-1 text-[13px] font-bold border-none font-sans text-[var(--active-color)] underline cursor-pointer`}
              >
                {" "}
                +{object.courses && object.courses.length}
              </button>
              <div
                ref={refUL}
                className={`max-h-[150px] course-num-dropdown overflow-hidden  px-2 py-2 rounded-md bottom-2 top-9 right-2  left-2 bg-white border shadow-lg absolute`}
              >
                <ul className="  max-h-[140px] pr-2 overflow-auto">
                  {object.courses &&
                    object.courses.map((item, index) => (
                      <Link
                        href={`/course_details/${
                          item.id + "-" + removeDoubleQuotes(item.course_name)
                        }`}
                        key={index}
                      >
                        <li className="text-[var(--active-color)] text-wrap bg-white border mb-1 p-1 rounded-md text-sm font-semibold hover:text-white hover:bg-[var(--active-color)] cursor-pointer ">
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
        <div className=" mt-2 font-bold font-sans pb-2 text-sm flex justify-between px-4">
          <h4 className="text-[var(--active-color)]">
            {removeDoubleQuotes(object.fee || 50000)}{" "}
            <span className=" font-[500] text-xs text-[var(--muted-color)]">
              {removeDoubleQuotes(object.fee_duration || "1st Yr Fees")}
            </span>
          </h4>
          <p className="flex gap-1 justify-center items-center font-[500]  text-[var(--muted-color)]">
            <span className="text-[var(--active-color)] font-bold">
              {object.reviewCount || 200}
            </span>
            <span className="text-xs">Reviews</span>
          </p>
        </div>
        {/* <hr /> */}
        {/* <p className="py-1 px-2 text-[var(--muted-color)] font-[500] text-xs line-clamp-1 font-sans">{object.description}</p> */}
        <hr />
        <Link
          href={`/college_details/${
            object.id + "-" + object.popular_name
          }?active=CourseFee`}
        >
          <p className="px-2 py-2 hover:bg-white hover:text-[var(--active-color)] font-raleway text-sm cursor-pointer p-1 flex font-semibold justify-between">
            <span className="">View All Courses & Fees</span>
            <span>
              <ChevronRight absoluteStrokeWidth className="h-5" />
            </span>
          </p>
        </Link>
        <hr />
        <p className="px-2 py-2 hover:bg-white hover:text-[var(--active-color)] font-raleway text-sm cursor-pointer p-1 flex font-semibold justify-between">
          <span>Download Brochure</span>
          <span>
            <ChevronRight absoluteStrokeWidth className="h-5" />
          </span>
        </p>
        <hr />
        <p className="px-2 py-2 hover:bg-white hover:text-[var(--active-color)] font-raleway text-sm cursor-pointer p-1 flex font-semibold justify-between">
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
