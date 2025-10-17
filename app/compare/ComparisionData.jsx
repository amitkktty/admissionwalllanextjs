"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { IoGitCompareSharp } from "react-icons/io5";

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

const ComparisionData = ({ data }) => {
  const colleges = data.map((college) => Object.values(college)[0]);

  const renderRow = (label, accessorFn) => (
    <tr className="border-b">
      <th className="text-left font-medium p-2 bg-gray-100">{label}</th>
      {colleges.map((college, idx) => (
        <td key={idx} className="p-2 border-l">
          {accessorFn(college)}
        </td>
      ))}
    </tr>
  );

  if (colleges.length === 0) return null;
  return (
    <Accordion
      type="multiple"
      defaultValue={["item-1", "item-2", "item-4", "item-5", "item-6"]}
      className="w-full space-y-5"
    >
      {/* Course Comparison */}
      <AccordionItem value="item-1" className="bg-white px-2 py-0 rounded-md">
        <AccordionTrigger className="text-2xl font-bold">
          Course Comparison
        </AccordionTrigger>
        <AccordionContent className=" custom-table overflow-x-auto">
          <table className="">
            <thead>
              <tr>
                <th>Field</th>
                {colleges.map((college, i) => (
                  <th key={i}>
                    {college.collegeHighlightsComparision.college_name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {renderRow("Course", (c) =>
                c.courseComparision.course_name.replace(/"/g, "")
              )}
              {renderRow("Eligibility", (c) =>
                c.courseComparision.eligibility.replace(/"/g, "")
              )}
              {renderRow("Mode", (c) => c.courseComparision.mode)}
              {renderRow(
                "Duration",
                (c) => c.courseComparision.course_duration
              )}
              {renderRow(
                "1st Yr Fees",
                (c) => `₹${c.courseComparision.fee.replace(/"/g, "")}`
              )}
            </tbody>
          </table>
        </AccordionContent>
      </AccordionItem>

      {/* Placement Comparison */}
      <AccordionItem value="item-2" className="bg-white px-2 py-0 rounded-md">
        <AccordionTrigger className="text-2xl font-bold">
          Placement Comparison
        </AccordionTrigger>
        <AccordionContent className=" custom-table overflow-x-auto mt-3">
          <table className="">
            <thead>
              <tr>
                <th>Field</th>
                {colleges.map((college, i) => (
                  <th key={i}>
                    {college.collegeHighlightsComparision.college_name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {renderRow(
                "Avg Package",
                (c) =>
                  c.placementComparision.avg_package.replace(/"/g, "") || "N/A"
              )}
              {renderRow(
                "Highest Package",
                (c) => c.placementComparision.highest_package || "N/A"
              )}
              {renderRow(
                "Top Recruiters",
                (c) => c.placementComparision.top_recruiter || "N/A"
              )}
            </tbody>
          </table>
        </AccordionContent>
      </AccordionItem>

      {/* Campus & Hostel Comparison */}
      <AccordionItem value="item-4" className="bg-white px-2 py-0 rounded-md">
        <AccordionTrigger className="text-2xl font-bold">
          Campus & Hostel Comparison
        </AccordionTrigger>
        <AccordionContent className=" custom-table overflow-x-auto mt-3">
          <table className="">
            <thead>
              <tr>
                <th>Field</th>
                {colleges.map((college, i) => (
                  <th key={i}>
                    {college.collegeHighlightsComparision.college_name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {renderRow(
                "Campus Size",
                (c) => c.collegeHighlightsComparision.campus_size
              )}
              {renderRow(
                "Location",
                (c) => c.collegeHighlightsComparision.college_locality
              )}
              {renderRow("Campus Tour", (c) => (
                <a
                  href={c.collegeHighlightsComparision.college_campus_tour}
                  target="_blank"
                  className="text-blue-600 underline"
                >
                  Watch Tour
                </a>
              ))}
              {renderRow("Hostel Image", (c) => (
                <img
                  src={c.hostelPhotoComparision.banner}
                  alt="Hostel"
                  className="max-w-[120px] rounded"
                />
              ))}
            </tbody>
          </table>
        </AccordionContent>
      </AccordionItem>

      {/* Facilities Comparison */}
      <AccordionItem value="item-5" className="bg-white px-2 py-0 rounded-md">
        <AccordionTrigger className="text-2xl font-bold">
          Facility Comparison
        </AccordionTrigger>
        <AccordionContent className=" custom-table overflow-x-auto mt-3">
          <table className="">
            <thead>
              <tr>
                <th>Facilities</th>
                {colleges.map((college, i) => (
                  <th key={i}>
                    {college.collegeHighlightsComparision.college_name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {renderRow("Available", (c) => (
                <ul className="list-disc list-inside">
                  {c.facilityComparision.facilities.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              ))}
            </tbody>
          </table>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-6" className="bg-white px-2 py-0 rounded-md">
        <AccordionTrigger className="text-2xl font-bold">
          Popular Comparison
        </AccordionTrigger>
        <AccordionContent className="mt-3">
          <div className="relative overflow-hidden w-full">
            <div className="flex animate-marquee-compare-sm md:animate-marquee-compare-md hover:animation-paused gap-5 w-max">
              {[...popularCompatison, ...popularCompatison].map(
                (group, index) => (
                  <div key={index} className="space-y-4 flex-shrink-0">
                    <div className="flex overflow-hidden border relative group/compare-group rounded-md">
                      {group.map((college, index) => (
                        <div
                          key={index}
                          className="min-w-[250px] border-r-2 border-r-[var(--active-color)] last:border-none relative max-w-[300px] h-[200px]"
                        >
                          <img
                            src={college.img}
                            alt={college.collegeName}
                            className="absolute size-full top-0 left-0 object-cover"
                          />
                          <div className="absolute bottom-0 left-0 w-full bg-white pl-3">
                            <h3 className="font-semibold text-[.95rem] text-[var(--active-color)]">
                              {college.collegeName}
                            </h3>
                            <p className="text-sm text-gray-600">
                              {college.courseName}
                            </p>
                          </div>
                          {group.length - 1 > index && (
                            <span className="absolute top-[50%] -right-3 z-[1] text-center bg-white/90 size-5 rounded-full text-[var(--active-color)] ring-[2px] ring-[var(--active-color)] font-semibold">
                              vs
                            </span>
                          )}
                        </div>
                      ))}
                      <div className="absolute top-full left-0 size-full bg-black/30 z-30 transition-all duration-300 ease-in-out group-hover/compare-group:top-0 flex items-center justify-center">
                        <button className="py-2 flex group mt-5 w-fit items-center gap-2 text-md font-sans px-5 text-white bg-[var(--active-color)] transition-all duration-200 ease-in-out rounded-md">
                          Compare{" "}
                          <span className="transition-all duration-200 ease-in-out md:-ml-4 md:opacity-0 group-hover:ml-0 group-hover:opacity-100">
                            <IoGitCompareSharp />
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default ComparisionData;
