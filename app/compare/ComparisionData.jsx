"use client";
import MajorTable from "@/components/MajorComponents/MajorTable";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { IoGitCompareSharp } from "react-icons/io5";

const courseComparison = {
  columns: ["Particulars", "College A", "College B", "Remarks"],
  rows: [
    {
      particulars: "Course Name",
      "college a": "B.Tech in Computer Science Engineering",
      "college b": "B.Tech in Computer Science Engineering",
      remarks: "Same course title across both colleges",
    },
    {
      particulars: "Duration",
      "college a": "4 Years",
      "college b": "4 Years",
      remarks: "Standard duration for engineering programs",
    },
    {
      particulars: "Average Annual Fee",
      "college a": "₹2,00,000",
      "college b": "₹2,50,000",
      remarks: "Slightly more expensive at College B",
    },
    {
      particulars: "Average Placement Package",
      "college a": "₹12 LPA",
      "college b": "₹10 LPA",
      remarks: "Higher placement at College A",
    },
    {
      particulars: "Top Recruiters",
      "college a": "Google, Microsoft, Amazon",
      "college b": "Infosys, TCS, Wipro",
      remarks: "College A attracts more global tech firms",
    },
    {
      particulars: "Entrance Exam",
      "college a": "JEE Advanced",
      "college b": "JEE Main",
      remarks: "More competitive for College A",
    },
    {
      particulars: "Campus Facilities",
      "college a": "Wi-Fi, Hostel, Labs, Sports Complex",
      "college b": "Wi-Fi, Hostel, Library",
      remarks: "More modern facilities at College A",
    },
    {
      particulars: "Internship Opportunities",
      "college a": "Offered from 2nd year",
      "college b": "Offered from 3rd year",
      remarks: "Earlier exposure at College A",
    },
    {
      particulars: "Accreditation",
      "college a": "AICTE, NBA, NAAC A++",
      "college b": "AICTE, NAAC A",
      remarks: "College A has better accreditation",
    },
    {
      particulars: "Foreign Exchange Programs",
      "college a": "Yes, with US & EU universities",
      "college b": "Limited opportunities",
      remarks: "Better global exposure from College A",
    },
  ],
};
const placementComparison = {
  columns: ["Particulars", "College A", "College B", "Remarks"],
  rows: [
    {
      particulars: "Average Package",
      "college a": "₹12 LPA",
      "college b": "₹9 LPA",
      remarks: "College A offers better average placements",
    },
    {
      particulars: "Highest Package",
      "college a": "₹60 LPA (Domestic)",
      "college b": "₹45 LPA (Domestic)",
      remarks: "College A leads in top-tier salary offers",
    },
    {
      particulars: "Placement Percentage",
      "college a": "98%",
      "college b": "92%",
      remarks: "Higher placement rate at College A",
    },
    {
      particulars: "Top Recruiters",
      "college a": "Google, Amazon, Microsoft, Goldman Sachs",
      "college b": "TCS, Infosys, Cognizant, Wipro",
      remarks: "College A attracts more product-based companies",
    },
    {
      particulars: "Core vs Non-core Jobs",
      "college a": "70% core, 30% non-core",
      "college b": "50% core, 50% non-core",
      remarks: "College A has stronger core job placements",
    },
    {
      particulars: "Internship to PPO Conversion",
      "college a": "30%",
      "college b": "20%",
      remarks: "Better pre-placement offers from internships at College A",
    },
    {
      particulars: "Average Internship Stipend",
      "college a": "₹30,000/month",
      "college b": "₹18,000/month",
      remarks: "College A provides better-paying internships",
    },
    {
      particulars: "Top Hiring Domains",
      "college a": "Software, Data Science, Consulting",
      "college b": "IT Services, Analytics, Support",
      remarks: "College A has a broader high-end domain spread",
    },
    {
      particulars: "Placement Support & Training",
      "college a": "Resume building, Mock Interviews, Industry Mentorship",
      "college b": "Workshops, Seminars",
      remarks: "More structured support at College A",
    },
    {
      particulars: "Alumni Network Involvement",
      "college a": "Strong alumni mentorship and referrals",
      "college b": "Moderate alumni engagement",
      remarks: "College A benefits from alumni-driven placements",
    },
  ],
};
const reviewsComparison = {
  columns: ["Particulars", "College A", "College B", "Remarks"],
  rows: [
    {
      particulars: "Overall Rating",
      "college a": "4.6 / 5",
      "college b": "4.2 / 5",
      remarks: "College A has slightly better overall feedback",
    },
    {
      particulars: "Faculty Quality",
      "college a": "Highly qualified, industry-experienced professors",
      "college b": "Knowledgeable faculty, less industry exposure",
      remarks: "College A faculty rated higher for practical insight",
    },
    {
      particulars: "Course Curriculum",
      "college a": "Regularly updated, project-oriented",
      "college b": "Theory-focused, updated occasionally",
      remarks: "College A offers more industry-relevant curriculum",
    },
    {
      particulars: "Infrastructure",
      "college a": "Modern labs, high-speed internet, green campus",
      "college b": "Decent infrastructure with basic facilities",
      remarks: "College A leads in tech and campus facilities",
    },
    {
      particulars: "Library & Resources",
      "college a": "24/7 library, huge digital repository",
      "college b": "Good physical library, limited digital content",
      remarks: "College A provides better learning resources",
    },
    {
      particulars: "Student Support",
      "college a": "Counseling, mentorship, academic support",
      "college b": "Basic support, limited mentorship programs",
      remarks: "College A offers a more nurturing environment",
    },
    {
      particulars: "Campus Life",
      "college a": "Vibrant with multiple fests and clubs",
      "college b": "Active student life, fewer events",
      remarks: "College A is more culturally active",
    },
    {
      particulars: "Peer Group",
      "college a": "Highly competitive, academically strong peers",
      "college b": "Balanced mix of students",
      remarks: "College A peers offer more learning competition",
    },
    {
      particulars: "Industry Exposure",
      "college a": "Frequent guest lectures and workshops",
      "college b": "Occasional seminars and webinars",
      remarks: "College A offers more real-world exposure",
    },
    {
      particulars: "Alumni Feedback",
      "college a": "Strongly positive, career shaping experience",
      "college b": "Mostly positive, moderate satisfaction",
      remarks: "Alumni from College A are more vocal and involved",
    },
  ],
};
const campusHostelComparison = {
  columns: ["Particulars", "College A", "College B", "Remarks"],
  rows: [
    {
      particulars: "Main Campus Building",
      "college a":
        "<img src='/images/'college a'/campus_main.jpg' alt='College A Campus' />",
      "college b":
        "<img src='/images/'college b'/campus_main.jpg' alt='College B Campus' />",
      remarks: "College A has a more modern architectural design",
    },
    {
      particulars: "Hostel Exterior",
      "college a":
        "<img src='/images/'college a'/hostel_exterior.jpg' alt='College A Hostel' />",
      "college b":
        "<img src='/images/'college b'/hostel_exterior.jpg' alt='College B Hostel' />",
      remarks: "Both are well-maintained; A is more spacious",
    },
    {
      particulars: "Hostel Room Interior",
      "college a":
        "<img src='/images/'college a'/room_interior.jpg' alt='College A Room' />",
      "college b":
        "<img src='/images/'college b'/room_interior.jpg' alt='College B Room' />",
      remarks: "College A offers more storage and better lighting",
    },
    {
      particulars: "Mess/Cafeteria",
      "college a":
        "<img src='/images/'college a'/mess.jpg' alt='College A Cafeteria' />",
      "college b":
        "<img src='/images/'college b'/mess.jpg' alt='College B Cafeteria' />",
      remarks: "College B cafeteria is more spacious, A is more hygienic",
    },
    {
      particulars: "Reading/Study Area",
      "college a":
        "<img src='/images/'college a'/study_area.jpg' alt='College A Study Room' />",
      "college b":
        "<img src='/images/'college b'/study_area.jpg' alt='College B Study Room' />",
      remarks: "College A has better lighting and decor",
    },
    {
      particulars: "Sports Complex",
      "college a":
        "<img src='/images/'college a'/sports_complex.jpg' alt='College A Sports Area' />",
      "college b":
        "<img src='/images/'college b'/sports_complex.jpg' alt='College B Sports Area' />",
      remarks:
        "College B has more outdoor space, A has better indoor facilities",
    },
    {
      particulars: "Wi-Fi and Tech Facilities",
      "college a":
        "<img src='/images/'college a'/tech_lab.jpg' alt='College A Tech Facilities' />",
      "college b":
        "<img src='/images/'college b'/tech_lab.jpg' alt='College B Tech Facilities' />",
      remarks: "Both have excellent digital infrastructure",
    },
  ],
};
const facilitiesComparison = {
  columns: ["Particulars", "College A", "College B", "Remarks"],
  rows: [
    {
      particulars: "Library",
      "college a": "Central Library with 24/7 access and digital resources",
      "college b": "Decent library, limited digital access",
      remarks: "College A offers a more modern library experience",
    },
    {
      particulars: "Laboratories",
      "college a": "Advanced labs with industry-grade equipment",
      "college b": "Functional labs, basic equipment",
      remarks: "College A has more updated lab infrastructure",
    },
    {
      particulars: "Wi-Fi & Internet",
      "college a": "Campus-wide high-speed Wi-Fi",
      "college b": "Wi-Fi in academic blocks only",
      remarks: "College A offers broader connectivity",
    },
    {
      particulars: "Hostel Facilities",
      "college a": "Spacious rooms, attached bathrooms, 24/7 electricity",
      "college b": "Compact rooms, shared washrooms",
      remarks: "College A provides better hostel living conditions",
    },
    {
      particulars: "Cafeteria",
      "college a": "Multi-cuisine, hygienic food court",
      "college b": "Standard mess with limited options",
      remarks: "College A has better food variety and quality",
    },
    {
      particulars: "Sports Complex",
      "college a": "Indoor & outdoor facilities with gym and courts",
      "college b": "Basic sports ground, no indoor games",
      remarks: "College A promotes physical wellness more",
    },
    {
      particulars: "Medical Facilities",
      "college a": "On-campus clinic, 24x7 ambulance",
      "college b": "First-aid room, tie-up with nearby hospital",
      remarks: "College A is more prepared for emergencies",
    },
    {
      particulars: "Transport",
      "college a": "Dedicated college buses, free shuttle",
      "college b": "Limited transport services",
      remarks: "College A offers better commuting support",
    },
    {
      particulars: "Auditorium",
      "college a": "1000+ seat modern auditorium with AV support",
      "college b": "Small seminar hall",
      remarks: "College A is better equipped for large events",
    },
    {
      particulars: "Innovation & Incubation Center",
      "college a": "Fully-equipped startup incubation center",
      "college b": "Limited innovation support",
      remarks: "College A encourages entrepreneurship more actively",
    },
  ],
};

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
