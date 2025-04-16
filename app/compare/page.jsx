"use client";

import CommentForm from "@/components/MajorComponents/CommentForm";
import comPareStore from "@/Store/compareStore";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";
import { IoGitCompareSharp } from "react-icons/io5";
import CompareCollegeCard from "./CompareCollegeCard";
import ComparisionData from "./ComparisionData";
import Link from "next/link";

const popularCompatison = [
  [
    {
      collegeId: "C001",
      courseId: "CR101",
      collegeName: "Springfield University",
      courseName: "Computer Science",
      img: "https://images.pexels.com/photos/7317589/pexels-photo-7317589.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      collegeId: "C003",
      courseId: "CR202",
      collegeName: "Riverside College",
      courseName: "Business Administration",
      img: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
  ],
  [
    {
      collegeId: "C002",
      courseId: "CR101",
      collegeName: "Greenfield Institute of Technology",
      courseName: "Computer Science",
      img: "https://images.pexels.com/photos/2566581/pexels-photo-2566581.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      collegeId: "C005",
      courseId: "CR303",
      collegeName: "Northwood Arts College",
      courseName: "Fine Arts",
      img: "https://images.pexels.com/photos/4145191/pexels-photo-4145191.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      collegeId: "C009",
      courseId: "CR505",
      collegeName: "MindBridge University",
      courseName: "Psychology",
      img: "https://images.pexels.com/photos/4101130/pexels-photo-4101130.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
  ],
  [
    {
      collegeId: "C004",
      courseId: "CR202",
      collegeName: "Horizon Business School",
      courseName: "Business Administration",
      img: "https://images.pexels.com/photos/5212326/pexels-photo-5212326.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      collegeId: "C006",
      courseId: "CR303",
      collegeName: "Artisan Design Institute",
      courseName: "Fine Arts",
      img: "https://images.pexels.com/photos/277253/pexels-photo-277253.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      collegeId: "C008",
      courseId: "CR404",
      collegeName: "Metro Polytechnic",
      courseName: "Mechanical Engineering",
      img: "https://images.pexels.com/photos/159220/lathe-machine-workshop-manufacture-159220.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      collegeId: "C010",
      courseId: "CR505",
      collegeName: "HumanFocus College",
      courseName: "Psychology",
      img: "https://images.pexels.com/photos/4101143/pexels-photo-4101143.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
  ],
  [
    {
      collegeId: "C007",
      courseId: "CR404",
      collegeName: "TechEdge Engineering College",
      courseName: "Mechanical Engineering",
      img: "https://images.pexels.com/photos/256381/pexels-photo-256381.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      collegeId: "C011",
      courseId: "CR606",
      collegeName: "Future Law Academy",
      courseName: "Law",
      img: "https://images.pexels.com/photos/4427613/pexels-photo-4427613.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
  ],
  [
    {
      collegeId: "C012",
      courseId: "CR101",
      collegeName: "UrbanTech College",
      courseName: "Computer Science",
      img: "https://images.pexels.com/photos/1181233/pexels-photo-1181233.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      collegeId: "C013",
      courseId: "CR505",
      collegeName: "NeuroCore Institute",
      courseName: "Psychology",
      img: "https://images.pexels.com/photos/4101013/pexels-photo-4101013.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      collegeId: "C014",
      courseId: "CR202",
      collegeName: "Global Business College",
      courseName: "Business Administration",
      img: "https://images.pexels.com/photos/2058132/pexels-photo-2058132.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      collegeId: "C015",
      courseId: "CR303",
      collegeName: "ArtSpace Institute",
      courseName: "Fine Arts",
      img: "https://images.pexels.com/photos/1051075/pexels-photo-1051075.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      collegeId: "C016",
      courseId: "CR707",
      collegeName: "AgriVision University",
      courseName: "Agricultural Science",
      img: "https://images.pexels.com/photos/2265976/pexels-photo-2265976.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
  ],
];
const comparisonCategories = [
  { id: "course-comparison", name: "Course Comparison" },
  { id: "placement-comparison", name: "Placement Comparison" },
  { id: "review-comparison", name: "Review Comparison" },
  { id: "campus-hostel-comparison", name: "Campus Hostel Comparison" },
  { id: "facility-comparison", name: "Facility Comparison" },
  { id: "popular-comparison", name: "Popular Comparison" },
];


function formatCollegeDetails(colleges) {
  return {
    college_details: colleges.map(college => ({
      college_id: parseInt(college.collegeId),
      course_id: parseInt(college.courseId),
    }))
  };
}
function buildComparisonSections(dataArray) {
  const sections = {
    courseComparison: [],
    placementComparison: [],
    reviewComparison: [],
    hostelComparison: [],
    facilityComparison: [],
  };

  const mergedData = {};

  // Step 1: Merge all entries by college ID
  dataArray.forEach((item) => {
    const collegeId = Object.keys(item)[0];
    const collegeData = item[collegeId];

    if (!mergedData[collegeId]) {
      mergedData[collegeId] = {
        collegeHighlightsComparision: collegeData.collegeHighlightsComparision
          ? [collegeData.collegeHighlightsComparision]
          : [],
        courseComparision: [],
        placementComparision: [],
        facilityComparision: null,
        hostelPhotoComparision: [],
      };
    }

    if (collegeData.courseComparision) {
      mergedData[collegeId].courseComparision.push(collegeData.courseComparision);
    }

    if (collegeData.placementComparision) {
      mergedData[collegeId].placementComparision.push(collegeData.placementComparision);
    }

    if (collegeData.facilityComparision) {
      mergedData[collegeId].facilityComparision = collegeData.facilityComparision;
    }

    if (collegeData.hostelPhotoComparision) {
      mergedData[collegeId].hostelPhotoComparision.push(collegeData.hostelPhotoComparision);
    }
  });

  // Step 2: Build final comparison sections
  Object.keys(mergedData).forEach((collegeId) => {
    const college = mergedData[collegeId];
    const highlight = college.collegeHighlightsComparision?.[0] || {};

    const collegeInfo = {
      id: collegeId,
      name: highlight.college_name || '',
      campusTour: highlight.college_campus_tour || '',
    };

    // Always push even if empty
    if (college.courseComparision.length) {
      college.courseComparision.forEach((course) => {
        sections.courseComparison.push({ ...collegeInfo, course });
      });
    } else {
      sections.courseComparison.push({ ...collegeInfo, course: {} });
    }

    if (college.placementComparision.length) {
      college.placementComparision.forEach((placement) => {
        sections.placementComparison.push({ ...collegeInfo, placement });
      });
    } else {
      sections.placementComparison.push({ ...collegeInfo, placement: {} });
    }

    // Always push a placeholder for reviews
    sections.reviewComparison.push({ ...collegeInfo, review: {} });

    if (college.hostelPhotoComparision.length) {
      college.hostelPhotoComparision.forEach((hostel) => {
        sections.hostelComparison.push({ ...collegeInfo, hostel });
      });
    } else {
      sections.hostelComparison.push({ ...collegeInfo, hostel: {} });
    }

    if (college.facilityComparision) {
      sections.facilityComparison.push({ ...collegeInfo, facility: college.facilityComparision });
    } else {
      sections.facilityComparison.push({ ...collegeInfo, facility: {} });
    }
  });

  return sections;
}







const ComparePage = () => {
  const [viewAll, setViewAll] = useState(false);
  const [viewAllComparisonData, setViewAllComparisonData] = useState(false);
  const [compareData, setCompareData] = useState([]);
  const [activeId, setActiveId] = useState("");

  const { noOfCollegesWantToCompare, compareColleges, setOpenModal } = comPareStore();

  async function getCompareData() {
    const data = formatCollegeDetails(compareColleges);
    try {
      const response = await fetch('https://api.admissionwala.com/api/compare-college', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer 12321`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data), 
      });
  
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
  
      const result = await response.json();

console.log('resultoffetchcompareData', result)
      setCompareData(result)

      setViewAllComparisonData(true);

    } catch (error) {
      console.error('GET with body failed:', error);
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

  useEffect(()=>{
    console.log('compareColleges', compareColleges)
    // console.log('formatCollegeDetails', formatCollegeDetails(compareColleges))
    setViewAllComparisonData(false);
  },[compareColleges])

  // useEffect(() => {
  //   const observer = new IntersectionObserver(
  //     (entries) => {
  //       entries.forEach((entry) => {
  //         if (entry.isIntersecting) {
  //           setActiveId(entry.target.id);
  //         }
  //       });
  //     },
  //     {
  //       rootMargin: "-50% 0px -49% 0px",
  //       threshold: 0,
  //     }
  //   );

  //   comparisonCategories.forEach((cat) => {
  //     const el = document.getElementById(cat.id);
  //     if (el) observer.observe(el);
  //   });

  //   return () => observer.disconnect();
  // }, []);

  return (
    <>
      <div className="both-side-padding mx-auto !container">
        <div className="relative mb-5 mt-3 rounded-md overflow-hidden bg-white p-2">
          <h1 className="text-lg font-semibold">IIT Bombay vs IIT Madras</h1>
          <div
            className={`mt-1 text-sm overflow-hidden transition-all duration-500 ${
              viewAll ? "max-h-[1000px] overflow-y-auto" : "max-h-[50px]"
            }`}
          >
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse
              voluptates repellendus aspernatur totam odio voluptas molestias
              dicta molestiae debitis natus enim eum nostrum possimus ut
              praesentium porro provident, fugiat ratione! Numquam tenetur
              nesciunt adipisci laboriosam. Necessitatibus optio repellendus,
              consectetur aspernatur, nostrum ea aperiam, atque laboriosam dolor
              eligendi magnam ipsum debitis assumenda quo. Sapiente adipisci
              eaque, error officia reiciendis cumque debitis cum exercitationem
              sint quae modi ex fugit architecto id nostrum soluta, quis impedit
              quaerat natus deserunt ipsum. Ea officia fugiat sit perferendis!
              Quod dolores perferendis sint unde. Amet quam voluptatem
              laudantium accusantium sunt, atque nesciunt aspernatur tenetur
              quod! Delectus tempora laborum quos facere eos maiores ipsam saepe
              alias sint pariatur, sunt sed quam voluptate earum assumenda
              minima labore repellat nobis quaerat nesciunt mollitia cumque
              molestiae ratione! Dolorum, esse provident iste nulla hic ea
              inventore perspiciatis cupiditate magnam. Nulla, eaque iste
              dolorum tempore sunt saepe adipisci esse at corporis! Nulla sed ut
              impedit facere eligendi rem. Magnam distinctio architecto commodi
              fuga, soluta, quos quaerat consequatur illum quibusdam laudantium,
              officiis consequuntur sed hic delectus fugiat quo. Laboriosam nemo
              numquam doloremque enim ab, libero quasi ullam officia repudiandae
              ad animi, dolor sit repellendus dolores ex saepe fugiat vitae
              recusandae adipisci accusamus provident. Repellendus dicta tempore
              tenetur voluptatibus cumque dolor quam voluptatem ut unde enim
              harum, explicabo qui animi maiores, recusandae repudiandae
              eligendi aliquid officia. Molestias ducimus adipisci, ex cumque
              sapiente ut est sequi, consectetur, dolor accusamus laborum soluta
              accusantium blanditiis? Nisi recusandae sint aperiam? Inventore
              rerum vitae dignissimos pariatur delectus asperiores voluptates,
              aperiam maxime dolor commodi impedit architecto iure, unde
              officiis voluptatem voluptatibus. Vero fugit blanditiis cumque
              error numquam impedit quam quos ad placeat laudantium consequatur
              magni, tempora animi ipsa enim culpa dolores, aut mollitia,
              sapiente ex nesciunt. Eum dignissimos magni ipsum nihil officiis
              aperiam tempora sapiente ad in. Aliquid earum beatae odio,
              reprehenderit at cupiditate delectus vero aspernatur repellat
              ipsam nesciunt ducimus suscipit accusamus eius dignissimos.
              Accusantium architecto totam ullam ducimus officiis amet
              consequatur dolores cupiditate earum voluptatem, possimus animi a,
              quo beatae sequi iste minima quae eligendi sint enim molestiae
              sapiente maiores assumenda porro! Eligendi labore inventore,
              voluptate nesciunt eos sed, tempora hic id repellat sint quaerat
              tempore saepe error molestiae. Repudiandae officiis, quibusdam
              aperiam voluptate eaque, incidunt necessitatibus, officia quaerat
              rem at sint odio dolorem dolorum impedit a omnis aspernatur maxime
              eligendi adipisci praesentium veritatis? Enim, ea velit,
              temporibus excepturi cupiditate vitae assumenda blanditiis,
              sapiente necessitatibus debitis ipsam consequatur fuga nostrum?
              Accusamus sint iusto enim repudiandae quisquam doloribus beatae
              voluptates maiores excepturi sequi assumenda similique qui,
              corrupti voluptatum voluptatibus, error quas. Nam incidunt sunt
              rerum ad sint minima repellat neque quisquam doloremque eaque odit
              laborum accusamus exercitationem officia tempore beatae, ut cum
              saepe illo numquam repudiandae magnam excepturi earum. Voluptate
              voluptates, eligendi qui quis ratione aliquam eum impedit optio
              aspernatur, perspiciatis quisquam at ipsa quidem atque. Possimus,
              odio! Veritatis fugit perferendis assumenda neque voluptatibus
              consequatur molestias id ullam, voluptatum eius laborum quidem,
              vitae eum dignissimos repudiandae. Nisi doloremque ipsam molestiae
              vitae soluta, suscipit perspiciatis harum, aperiam possimus, eum
              itaque eos?
            </p>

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
            {/* <ol className="bg-white p-2 rounded-md h-fit list-decimal space-y-2 list-inside ">
              <p className=" text-lg font-semibold hover:underline">Table of Content</p>
              {comparisonCategories.map((category, index) => (
                <li className={`whitespace-nowrap ${activeId === category.id && 'bg-red-500'} hover:bg-[var(--active-color)] hover:text-white py-1 px-2 rounded-md transition-all duration-200 ease-in-out`}>
                  <Link
                    href={"#" + category.id}
                    key={index}
                    className={` text-[1rem]  rounded-md`}
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ol> */}

            <ComparisionData data={compareData} />
          </div>
        )}

        <div className=" my-5">
          <CommentForm />
        </div>
      </div>
    </>
  );
};

export default ComparePage;
