"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { FaLongArrowAltRight } from "react-icons/fa";
import { FaArrowLeftLong } from "react-icons/fa6";
import { IoIosCloseCircleOutline } from "react-icons/io";
const MegaDropDown = ({ object, menuOpen, refEle }) => {
  function filterExamsByCategory(categoryName) {
    let filtered = [];
    if (categoryName !== "") {
      let arrayF = object.filter(
        (exam) => exam.name.toLowerCase() === categoryName.toLowerCase()
      );
      filtered = arrayF[0].subCategory;
    }
    return filtered;
  }

  const [isDetailsActive, setIsDetailsActive] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(object[0].name);
  const [filterCourse, setFilterCourse] = useState(
    filterExamsByCategory(selectedCourse)
  );

  function handleSetValue(value) {
    setSelectedCourse(value);
    setIsDetailsActive(true);
  }
  const handleBackClick = () => {
    setIsDetailsActive(false);
    setFilterCourse(filterExamsByCategory(""));
    setSelectedCourse("");
  };
  useEffect(() => {
    if (window.innerWidth < 768) {
      setIsDetailsActive(false);
      setFilterCourse(filterExamsByCategory(""));
      setSelectedCourse("");
    }
  }, []);

  useEffect(() => {
    setFilterCourse(filterExamsByCategory(selectedCourse));
  }, [selectedCourse]);

  return (
    <div className="mega-drop-down bg-black/50 h-full   text-white   ">
      <div className="  !container both-side-padding !px-0 md:!px-[5%]  mx-auto  ">
        <div
          ref={refEle}
          className="dropdown-content-div rounded-b-lg  min-h-screen min-w-screen md:min-h-[75dvh] md:max-h-[75dvh] bg-[#f5f7fd]   flex gap-1 md:w-full"
        >
          <div
            className={`md:w-[20%] relative transform ${
              isDetailsActive ? "translate-x-[-100%] w-0" : "w-full"
            } md:translate-x-[0%] pt-12 md:pt-2 transition-all duration-300 bg-[var(--medium-light-color)] ease-in-out min-h-full overflow-y-auto hide-scroll overflow-x-hidden`}
          >
            <button
              className=" text-[var(--active-color)] top-0 right-0  absolute md:hidden text-5xl  "
              onClick={() => menuOpen(false)}
            >
              <IoIosCloseCircleOutline />
            </button>

            {object.map((item, index) => (
              <p
                key={index}
                onClick={() => handleSetValue(item.name)}
                onMouseEnter={() => handleSetValue(item.name)}
                className={`py-1 px-3 flex  items-center justify-between text-[var(--active-color)] hover:underline cursor-pointer  transition-all duration-200 ease-in
                  ${item.name === selectedCourse ? "font-bold underline" : ""}
                  `}
              >
                {item.name}{" "}
                {item.name === selectedCourse && (
                  <span>
                    <FaLongArrowAltRight />
                  </span>
                )}
              </p>
            ))}
          </div>
          {filterCourse && (
            <div className="flex-1 pt-2 px-4 transition-all duration-300 ease-in-out overflow-y-auto overflow-x-hidden grid lg:grid-cols-4 md:grid-cols-3  text-[var(--muted-color)]">
              <p
                onClick={handleBackClick}
                className="text-lg flex md:hidden justify-center items-center gap-2 mb-3 font-bold bg-[var(--active-color)] text-white rounded-full py-1 h-10 text-center"
              >
                <FaArrowLeftLong /> Go Back
              </p>
              {filterCourse.map((item, index) => (
                <div key={index}>
                  <Link href={"/colleges"}>
                    <p className="text-[var(--active-color)] font-semibold mb-2">
                      {item.name}
                    </p>
                  </Link>
                  <ul>
                    {item.details.map((exam, index) => (
                      <li
                        key={index}
                        className="text-sm capitalize cursor-pointer hover:text-[var(--active-color)] transition-all duration-200 ease-in-out "
                      >
                        {exam}
                      </li>
                    ))}
                    <li className="text-sm capitalize py-1 hover:underline cursor-pointer text-[var(--active-color)] transition-all duration-200 ease-in-out ">
                      View All
                    </li>
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MegaDropDown;
