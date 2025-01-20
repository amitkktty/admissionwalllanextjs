"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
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
    <div className="mega-drop-down font-raleway text-white text-lg md:text-sm font-semibold ">
      <div
        className="dropdown-content-div pt-3 bg-[#f5f7fd]   flex gap-1 w-full !container both-side-padding mx-auto "
        ref={refEle}
      >
        <div
          className={`md:w-[26%] relative transform ${
            isDetailsActive ? "translate-x-[-100%] w-0" : "w-full"
          } md:translate-x-[0%] pt-12 md:pt-0 transition-all duration-300  ease-in-out md:pr-4 h-full overflow-y-auto hide-scroll overflow-x-hidden`}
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
              className={`py-2 px-3 mt-1 rounded-md last:mb-5 hover:bg-[var(--active-color)] hover:text-white cursor-pointer  transition-all duration-200 ease-in ${
                item.name === selectedCourse
                  ? "text-[white] bg-[var(--active-color)] side-arrow-menu"
                  : "bg-[var(--lighter-bg-color)] text-[var(--active-color)]"
              }`}
            >
              {item.name}
            </p>
          ))}
        </div>
        {filterCourse && (
          <div className="flex-1 transition-all duration-300 ease-in-out md:mt-1 overflow-y-auto overflow-x-hidden grid md:grid-cols-3 mt-5  md:pl-5 text-[var(--muted-color)]">
            <p
              onClick={handleBackClick}
              className="text-lg flex md:hidden justify-center items-center gap-2 mb-3 font-bold bg-[var(--active-color)] text-white rounded-full py-1 h-10 text-center"
            >
              <FaArrowLeftLong /> Go Back
            </p>
            {filterCourse.map((item, index) => (
              <div key={index}>
                <Link href={'/colleges'}>
                <p className="text-[var(--active-color)] mb-2">{item.name}</p>
                </Link>
                <ul>
                  {item.details.map((exam, index) => (
                    <li
                      key={index}
                      className="text-xs capitalize py-1 cursor-pointer hover:text-[var(--active-color)] transition-all duration-200 ease-in-out "
                    >
                      {exam}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MegaDropDown;
