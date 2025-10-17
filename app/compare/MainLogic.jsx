'use client'
import dynamic from 'next/dynamic';

// Dynamically import components
const CompareCollegeCard = dynamic(() => import("./CompareCollegeCard"));
const ComparisionData = dynamic(() => import("./ComparisionData"));

// Regular imports for other modules and hooks
import comPareStore from "@/Store/compareStore";
import { ChevronDown, ChevronUp } from "lucide-react";
import { IoGitCompareSharp } from "react-icons/io5";
import { useEffect, useState } from "react";

function formatCollegeDetails(colleges) {
    return {
      college_details: colleges.map((college) => ({
        college_id: parseInt(college.collegeId),
        course_id: parseInt(college.courseId),
      })),
    };
  }
  
  const generateMultiCollegeCourseComparison = (colleges) => {
    // If no colleges passed, return a dummy VS-style paragraph
    if (!Array.isArray(colleges) || colleges.length === 0) {
      return "College A and College B are often compared by students for various undergraduate and postgraduate programs. While both institutions offer unique advantages in academics, infrastructure, and placement opportunities, the right choice depends on individual preferences and career goals.";
    }
  
    // Group colleges by course name
    const courseGroups = {};
  
    colleges.forEach(({ collegeName, courseName }) => {
      const trimmedCourse = courseName?.trim() || "Unknown Course";
      const trimmedCollege = collegeName?.trim() || "Unnamed College";
  
      if (!courseGroups[trimmedCourse]) {
        courseGroups[trimmedCourse] = [];
      }
  
      courseGroups[trimmedCourse].push(trimmedCollege);
    });
  
    // Create comparison paragraphs per course
    const paragraphs = Object.entries(courseGroups).map(
      ([course, collegeList]) => {
        let formattedColleges;
  
        if (collegeList.length === 1) {
          formattedColleges = collegeList[0];
        } else if (collegeList.length === 2) {
          formattedColleges = `${collegeList[0]} and ${collegeList[1]}`;
        } else {
          formattedColleges = `${collegeList.slice(0, -1).join(", ")}, and ${collegeList.slice(-1)}`;
        }
  
        return `${formattedColleges} offer the ${course} program. This course is designed to combine theoretical knowledge with practical experience, helping students build a strong academic foundation and industry readiness. Each institution has its own advantages, including faculty expertise, modern infrastructure, research facilities, and placement support, making them excellent options for students considering ${course}.`;
      }
    );
  
    return paragraphs.join(" ");
  };
  
  const generateCollegeVsTitle = (colleges) => {
    if (!Array.isArray(colleges) || colleges.length === 0) return "College A Vs College B";
  
    const collegeNames = colleges.map((college) => college.collegeName.trim());
    return collegeNames.join(" vs ");
  };

const MainLogic = () => {
    const [viewAll, setViewAll] = useState(false);
    const [viewAllComparisonData, setViewAllComparisonData] = useState(false);
    const [compareData, setCompareData] = useState([]);
  
    const { noOfCollegesWantToCompare, compareColleges, setOpenModal } =
      comPareStore();
  
    async function getCompareData() {
      const data = formatCollegeDetails(compareColleges);
      try {
        const response = await fetch(
          "https://api.admissionwala.com/api/compare-college",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer 12321`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
          }
        );
  
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
  
        const result = await response.json();
  
        console.log("resultoffetchcompareData", result);
        setCompareData(result);
  
        setViewAllComparisonData(true);
      } catch (error) {
        console.error("GET with body failed:", error);
      }
    }
  
    useEffect(() => {
      if (typeof window !== "undefined") {
        const url = new URL(window.location.href);
        const id = url.searchParams.get("id") || "";
        const name = url.searchParams.get("name") || "";
        if (id && name) setOpenModal(true);
      }
    }, []);
  
    useEffect(() => {
      setViewAllComparisonData(false);
      console.log("comparecolleges", compareColleges);
    }, [compareColleges]);
  
    return (
      <>
        <div className="both-side-padding mx-auto !container">
          <div className="relative mb-5 mt-3 rounded-md overflow-hidden bg-white p-2">
            <h1 className="text-lg font-semibold">
              {generateCollegeVsTitle(compareColleges)}
            </h1>
            <div
              className={`mt-1 text-sm overflow-hidden transition-all duration-500 ${
                viewAll ? "max-h-[1000px] overflow-y-auto" : "max-h-[50px]"
              }`}
            >
              <p>{generateMultiCollegeCourseComparison(compareColleges)}</p>
  
              <div
                className={`absolute  bottom-0 w-full  ${
                  !viewAll &&
                  "bg-gradient-to-t from-white  to-transparent  h-[80%] left-0"
                }`}
              >
                <button
                  onClick={() => setViewAll(!viewAll)}
                  className={` flex justify-center items-center gap-[1px] absolute bottom-[2px] ${
                    viewAll ? "right-3 bottom-2" : "left-[calc(50%-27px)]"
                  } text-xs text-[var(--active-color)] hover:underline font-semibold`}
                >
                  {viewAll ? "Read Less" : "Read More"}{" "}
                  {viewAll ? (
                    <ChevronUp className="size-4" />
                  ) : (
                    <ChevronDown className="size-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
          <div
            className={`flex ${
              !compareColleges.length > 0 && "justify-center md:justify-normal"
            } gap-7 pb-2 mb-3  overflow-x-auto`}
          >
            {compareColleges.map((college, index) => (
              <div className=" relative" key={index}>
                <CompareCollegeCard object={college} />
                {compareColleges && index + 1 < noOfCollegesWantToCompare && (
                  <div className=" z-10 w-[1px] -right-4 top-2 md:top-4 absolute h-[85%] md:h-[90%] flex items-center  bg-[var(--active-color)] ">
                    <span className=" uppercase bg-[var(--active-color)] rounded-full p-1 px-[0.35rem] text-[0.5rem] font-semibold -ml-[0.7rem] text-white ">
                      or
                    </span>
                  </div>
                )}
              </div>
            ))}
            {compareColleges &&
              compareColleges.length < noOfCollegesWantToCompare && (
                <CompareCollegeCard />
              )}
          </div>
          {compareColleges.length > 1 && !viewAllComparisonData && (
            <div className=" flex justify-center mb-5">
              <button
                onClick={getCompareData}
                className="py-2 flex group mt-5 w-fit items-center gap-2 text-md font-sans px-5 text-white bg-[var(--active-color)]  transition-all duration-200 ease-in-out rounded-md"
              >
                Compare All Colleges{" "}
                <span className="transition-all duration-200 ease-in-out md:-ml-4 md:opacity-0 group-hover:ml-0 group-hover:opacity-100">
                  <IoGitCompareSharp />
                </span>
              </button>
            </div>
          )}
          {viewAllComparisonData && (
            <div className=" my-5  gap-5">
              <ComparisionData data={compareData} />
            </div>
          )}
        </div>
      </>
    );
  };
  
  export default MainLogic;