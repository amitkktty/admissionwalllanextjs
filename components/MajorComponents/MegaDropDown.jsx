"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { FaLongArrowAltRight } from "react-icons/fa";
import { FaArrowLeftLong } from "react-icons/fa6";
import { IoIosCloseCircleOutline } from "react-icons/io";

const DropDownContent = ({ object ,menuOpen }) => {
  function checkUrl(params) {
    if (params.includes('exam')) return 'exams';
    if (params.includes('course')) return 'courses';
    return 'colleges'
  }

  return (
    <div className="flex-1 gap-3 px-4 grid md:grid-cols-4 md:px-2 text-black md:h-[500px] mx-auto md:max-h-[78dvh] max-h-screen overflow-auto ">
      <div>
        <div>
          <p>{object[0].name}</p>
          <div className="flex flex-col">
            {object[0].details.map((item, index) => (
              <Link
              onClick={() => menuOpen(false)}
                href={`${object[0].url + item.id + "-" + item.name}`}
                key={index}
                className="py-1 text-xs text-[var(--muted-color)] hover:text-[var(--active-color)] hover:font-semibold hover:underline  cursor-pointer"
              >
                {item.name}
              </Link>
            ))}
            <Link
            onClick={() => menuOpen(false)}
                className="py-1 text-xs text-[var(--active-color)] font-semibold hover:underline  cursor-pointer"
              href={`/${checkUrl(object[0].url)}`}
            >
                    View All
            </Link>
          </div>
        </div>
        <div className="md:mt-2">
          <p>{object[1].name}</p>
          <div className="flex flex-col">
            {object[1].details.map((item, index) => (
              <Link
              onClick={() => menuOpen(false)}
                href={`${object[1].url + item.id + "-" + item.name}`}
                key={index}
                className="py-1 text-xs text-[var(--muted-color)] hover:text-[var(--active-color)] hover:font-semibold hover:underline  cursor-pointer"
              >
                {item.name}
              </Link>
            ))}
            <Link
            onClick={() => menuOpen(false)}
                className="py-1 text-xs text-[var(--active-color)] font-semibold hover:underline  cursor-pointer"
              href={`/${checkUrl(object[1].url)}`}
            >
                    View All
            </Link>
          </div>
        </div>
      </div>
      <div>
        <div>
          <p>{object[2].name}</p>
          <div className="flex flex-col">
            {object[2].details.map((item, index) => (
              <Link
              onClick={() => menuOpen(false)}
                href={`${object[2].url + item.id + "-" + item.name}`}
                key={index}
                className="py-1 text-xs text-[var(--muted-color)] hover:text-[var(--active-color)] hover:font-semibold hover:underline  cursor-pointer"
              >
                {item.name}
              </Link>
            ))}
            <Link
            onClick={() => menuOpen(false)}
                className="py-1 text-xs text-[var(--active-color)] font-semibold hover:underline  cursor-pointer"
              href={`/${checkUrl(object[2].url)}`}
            >
                    View All
            </Link>
          </div>
        </div>
        <div className="md:mt-2">
          <p>{object[3].name}</p>
          <div className="flex flex-col">
            {object[3].details.map((item, index) => (
              <Link
              onClick={() => menuOpen(false)}
                href={`${object[3].url + item.id + "-" + item.name}`}
                key={index}
                className="py-1 text-xs text-[var(--muted-color)] hover:text-[var(--active-color)] hover:font-semibold hover:underline  cursor-pointer"
              >
                {item.name}
              </Link>
            ))}
            <Link
            onClick={() => menuOpen(false)}
                className="py-1 text-xs text-[var(--active-color)] font-semibold hover:underline  cursor-pointer"
              href={`/${checkUrl(object[3].url)}`}
            >
                    View All
            </Link>
          </div>
        </div>
      </div>
      <div>
        <p>{object[4].name}</p>
        <div className="flex flex-col">
          {object[4].details.map((item, index) => (
            <Link
            onClick={() => menuOpen(false)}
              href={`${object[4].url + item.id + "-" + item.name}`}
              key={index}
              className="py-1 text-xs text-[var(--muted-color)] hover:text-[var(--active-color)] hover:font-semibold hover:underline  cursor-pointer"
            >
              {item.name}
            </Link>
          ))}
          <Link
          onClick={() => menuOpen(false)}
                className="py-1 text-xs text-[var(--active-color)] font-semibold hover:underline  cursor-pointer"
              href={`/${checkUrl(object[4].url)}`}
            >
                    View All
            </Link>
        </div>
      </div>
      <div>
        <p>{object[5].name}</p>
        <div className="flex flex-col">
          {object[5].details.map((item, index) => (
            <Link
            onClick={() => menuOpen(false)}
              href={`${object[5].url + item.id + "-" + item.name}`}
              key={index}
              className="py-1 text-xs text-[var(--muted-color)] hover:text-[var(--active-color)] hover:font-semibold hover:underline  cursor-pointer"
            >
              {item.name}
            </Link>
          ))}
          <Link
          onClick={() => menuOpen(false)}
                className="py-1 text-xs text-[var(--active-color)] font-semibold hover:underline  cursor-pointer"
              href={`/${checkUrl(object[5].url)}`}
            >
                    View All
            </Link>
        </div>
      </div>
    </div>
  );
};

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
    // setFilterCourse(filterExamsByCategory(""));
    // setSelectedCourse("");
  };
  // useEffect(() => {
  //   if (window.innerWidth < 768) {
  //     setIsDetailsActive(false);
  //     setFilterCourse(filterExamsByCategory(""));
  //     setSelectedCourse("");
  //   }
  // }, []);

  useEffect(() => {
    setFilterCourse(filterExamsByCategory(selectedCourse));
  }, [selectedCourse]);

  return (
    <div className="mega-drop-down bg-black/50 h-full   text-white   ">
      <div className="  !container both-side-padding !px-0 md:!px-[5%]  mx-auto  ">
        <div
          ref={refEle}
          className="dropdown-content-div rounded-b-lg relative  min-h-screen min-w-screen md:min-h-fit md:max-h-[78dvh] bg-[#f5f7fdfb]   flex gap-1 md:w-full"
        >
          <div className=" absolute bottom-0 opacity-10 right-0 bg-[var(--active-color)] size-48 z-[1] rounded-tl-[200%]"></div>
          {/* <div className=" absolute bottom-0 opacity-30 left-0 bg-[var(--active-color)] size-28 z-[1] rounded-tr-[200%]"></div> */}

          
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
            <div className={`${isDetailsActive?'w-full':'w-0 md:w-full'}`}>
              <p
                onClick={handleBackClick}
                className="text-lg flex md:hidden w-full justify-center items-center gap-2 mb-3 font-bold bg-[var(--active-color)] text-white rounded-full py-1 h-10 text-center"
              >
                <FaArrowLeftLong /> Go Back
              </p>

              <DropDownContent menuOpen={menuOpen} object={filterCourse} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MegaDropDown;
