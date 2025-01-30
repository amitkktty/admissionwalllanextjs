'use client'
import React, { useState } from 'react'
import MajorTable from './MajorTable';
import useAppStore from '@/Store/useAppStore';

const CourseDetails = () => {
  const tabs = ["Overview", "Syllabus","Fee Structure", "Placement", "Popular Course"];
  const {tabActiveTab,setTabActiveTab} = useAppStore()

  const btechNews = [
    {
      title: "AICTE Updates B.Tech Curriculum for 2024",
      dateTime: "2024-12-27 10:30 AM",
      summary:
        "The AICTE has introduced new subjects focusing on AI and Data Science for B.Tech programs starting next academic year.",
    },
    {
      title: "IIT Bombay Opens Registration for TechFest 2024",
      dateTime: "2024-12-25 08:00 AM",
      summary:
        "IIT Bombay invites students for its annual technical fest, featuring robotics and coding competitions.",
    },
    {
      title: "NIRF Rankings 2024: Top B.Tech Colleges Announced",
      dateTime: "2024-12-20 03:45 PM",
      summary:
        "The National Institutional Ranking Framework has released its 2024 rankings with IIT Madras at the top.",
    },
    {
      title: "NIRF Rankings 2024: Top B.Tech Colleges Announced",
      dateTime: "2024-12-20 03:45 PM",
      summary:
        "The National Institutional Ranking Framework has released its 2024 rankings with IIT Madras at the top.",
    },
    
  ];
  const btechSyllabus = {
    heading: "Detailed Syllabus for B.Tech Program (All Branches)",
    description:
      "The B.Tech syllabus is designed to provide students with a strong foundation in engineering principles, along with specialized knowledge in their chosen discipline. Below is a comprehensive table covering core subjects, electives, and additional activities for various branches of B.Tech.",
    columns: [
      "Year/Semester",
      "Subjects",
      "Description",
      "Branch Applicability",
      "Lab/Practical Included",
    ],
    rows: [
      {
        "year/semester": "Year 1 / Semester 1",
        subjects:
          "Engineering Mathematics-I, Engineering Physics, Programming Basics",
        description:
          "Foundation courses in mathematics, physics, and introductory programming.",
        "branch applicability": "All Branches",
        "lab/practical included": "Yes (Physics and Programming Labs)",
      },
      {
        "year/semester": "Year 1 / Semester 2",
        subjects:
          "Engineering Chemistry, Engineering Mechanics, Data Structures",
        description:
          "Building a foundation in chemistry, mechanics, and data organization.",
        "branch applicability": "All Branches",
        "lab/practical included": "Yes (Chemistry and Data Structures Labs)",
      },
      {
        "year/semester": "Year 2 / Semester 3",
        subjects:
          "Analog Electronics, Strength of Materials, Thermodynamics, Database Management Systems",
        description:
          "Core engineering subjects begin; specialized topics introduced based on branch.",
        "branch applicability": "ECE, Mechanical, CSE (as applicable)",
        "lab/practical included": "Yes (Branch-Specific Labs)",
      },
      {
        "year/semester": "Year 2 / Semester 4",
        subjects:
          "Control Systems, Communication Systems, Theory of Machines, Operating Systems",
        description:
          "Specialized knowledge in systems and machine functionalities.",
        "branch applicability": "ECE, Mechanical, CSE",
        "lab/practical included": "Yes (Branch-Specific Labs)",
      },
      {
        "year/semester": "Year 3 / Semester 5",
        subjects:
          "Microprocessors, Fluid Mechanics, Software Engineering, Structural Analysis",
        description:
          "Advanced courses in microprocessors, software development, and structural mechanics.",
        "branch applicability": "ECE, Mechanical, Civil, CSE",
        "lab/practical included": "Yes (Branch-Specific Labs)",
      },
      {
        "year/semester": "Year 3 / Semester 6",
        subjects:
          "Artificial Intelligence, Heat Transfer, Geotechnical Engineering, Machine Learning",
        description: "Emerging technologies and critical engineering domains.",
        "branch applicability": "CSE, Mechanical, Civil",
        "lab/practical included": "Yes (Branch-Specific Labs)",
      },
      {
        "year/semester": "Year 4 / Semester 7",
        subjects: "Electives, Capstone Project, Industry Internship",
        description:
          "Focus on electives and hands-on application through projects and internships.",
        "branch applicability": "All Branches",
        "lab/practical included": "Project-Based Work",
      },
      {
        "year/semester": "Year 4 / Semester 8",
        subjects:
          "Electives, Entrepreneurship, Advanced Topics in Specialization",
        description:
          "Preparing for career roles and higher studies with advanced and elective courses.",
        "branch applicability": "All Branches",
        "lab/practical included": "Yes (Elective-Specific Labs)",
      },
    ],
  };

  const btechFeeStructure = {
    heading: "B.Tech Fee Structure (All Branches)",
    description: 
      "The fee structure for the B.Tech program includes tuition fees, hostel fees, examination fees, and other charges. Below is a detailed breakdown of the annual fees for various categories.",
    columns: [
      "Year",
      "Tuition Fee",
      "Hostel Fee",
      "Examination Fee",
      "Other Charges",
      "Total Fee",
    ],
    rows: [
      {
        year: "Year 1",
        "tuition fee": "₹1,50,000",
        "hostel fee": "₹60,000",
        "examination fee": "₹5,000",
        "other charges": "₹10,000",
        "total fee": "₹2,25,000",
      },
      {
        year: "Year 2",
        "tuition fee": "₹1,50,000",
        "hostel fee": "₹60,000",
        "examination fee": "₹5,000",
        "other charges": "₹10,000",
        "total fee": "₹2,25,000",
      },
      {
        year: "Year 3",
        "tuition fee": "₹1,50,000",
        "hostel fee": "₹60,000",
        "examination fee": "₹5,000",
        "other charges": "₹10,000",
        "total fee": "₹2,25,000",
      },
      {
        year: "Year 4",
        "tuition fee": "₹1,50,000",
        "hostel fee": "₹60,000",
        "examination fee": "₹5,000",
        "other charges": "₹10,000",
        "total fee": "₹2,25,000",
      },
      {
        year: "Scholarship (Merit-Based)",
        "tuition fee": "₹75,000",
        "hostel fee": "₹30,000",
        "examination fee": "₹5,000",
        "other charges": "₹5,000",
        "total fee": "₹1,15,000",
      },
      {
        year: "Scholarship (Need-Based)",
        "tuition fee": "₹50,000",
        "hostel fee": "₹30,000",
        "examination fee": "₹5,000",
        "other charges": "₹5,000",
        "total fee": "₹90,000",
      },
      {
        year: "NRI/International Students",
        "tuition fee": "$5,000",
        "hostel fee": "$2,000",
        "examination fee": "$200",
        "other charges": "$500",
        "total fee": "$7,700",
      },
    ],
};


  const placementDetails = {
    heading: "B.Tech Placement Statistics and Insights",
    description:
      "The placement process for B.Tech graduates provides opportunities to work in leading organizations across various sectors. Below is a detailed table outlining placement statistics, package details, and hiring companies.",
    columns: [
      "Year",
      "Branch",
      "Placement Rate (%)",
      "Highest Package (LPA)",
      "Average Package (LPA)",
      "Top Recruiting Companies",
    ],
    rows: [
      {
        year: "2024",
        branch: "Computer Science and Engineering (CSE)",
        "placement rate (%)": 95,
        "highest package (lpa)": 75,
        "average package (lpa)": 15,
        "top recruiting companies": "Google, Microsoft, Amazon, Adobe, Infosys",
      },
      {
        year: "2024",
        branch: "Electronics and Communication Engineering (ECE)",
        "placement rate (%)": 90,
        "highest package (lpa)": 50,
        "average package (lpa)": 12,
        "top recruiting companies":
          "Qualcomm, Samsung, Intel, Texas Instruments, Wipro",
      },
      {
        year: "2024",
        branch: "Mechanical Engineering",
        "placement rate (%)": 85,
        "highest package (lpa)": 20,
        "average package (lpa)": 8,
        "top recruiting companies":
          "Tata Motors, Bosch, L&T, Mahindra, Siemens",
      },
      {
        year: "2024",
        branch: "Civil Engineering",
        "placement rate (%)": 80,
        "highest package (lpa)": 18,
        "average package (lpa)": 7,
        "top recruiting companies":
          "L&T Construction, Gammon India, DLF, Shapoorji Pallonji, Hindustan Construction Company",
      },
      {
        year: "2024",
        branch: "Electrical Engineering",
        "placement rate (%)": 88,
        "highest package (lpa)": 25,
        "average package (lpa)": 10,
        "top recruiting companies":
          "Schneider Electric, ABB, BHEL, Siemens, NTPC",
      },
      {
        year: "2024",
        branch: "Information Technology (IT)",
        "placement rate (%)": 92,
        "highest package (lpa)": 60,
        "average package (lpa)": 14,
        "top recruiting companies": "Google, TCS, Cognizant, Accenture, Wipro",
      },
      {
        year: "2024",
        branch: "Chemical Engineering",
        "placement rate (%)": 75,
        "highest package (lpa)": 22,
        "average package (lpa)": 9,
        "top recruiting companies":
          "Reliance Industries, Indian Oil, GAIL, BPCL, ONGC",
      },
      {
        year: "2024",
        branch: "Aeronautical Engineering",
        "placement rate (%)": 78,
        "highest package (lpa)": 30,
        "average package (lpa)": 12,
        "top recruiting companies": "HAL, DRDO, ISRO, Boeing, Airbus",
      },
    ],
  };

  const popularCourses = {
    heading: "Most Popular B.Tech Courses in 2024",
    description:
      "B.Tech programs offer various specializations to cater to diverse interests and career aspirations. Below is a table highlighting the most sought-after courses, their core focus, and career prospects.",
    columns: ["Course Name", "Core Focus", "Top Career Prospects"],
    rows: [
      {
        "course name": "Computer Science and Engineering (CSE)",
        "core focus": "Programming, Data Structures, Algorithms, AI, and ML",
        "top career prospects":
          "Software Developer, Data Scientist, AI/ML Engineer",
      },
      {
        "course name": "Electronics and Communication Engineering (ECE)",
        "core focus": "Communication Systems, Analog/Digital Electronics, VLSI",
        "top career prospects":
          "Embedded Systems Engineer, Communication Engineer",
      },
      {
        "course name": "Mechanical Engineering",
        "core focus": "Thermodynamics, Fluid Mechanics, Robotics, CAD/CAM",
        "top career prospects":
          "Design Engineer, Mechanical Analyst, Robotics Specialist",
      },
      {
        "course name": "Civil Engineering",
        "core focus":
          "Structural Engineering, Geotechnical Engineering, Construction",
        "top career prospects":
          "Structural Engineer, Site Manager, Urban Planner",
      },
      {
        "course name": "Electrical Engineering",
        "core focus": "Power Systems, Circuit Design, Renewable Energy",
        "top career prospects":
          "Electrical Engineer, Power Systems Analyst, Energy Consultant",
      },
      {
        "course name": "Information Technology (IT)",
        "core focus": "Software Development, Networking, Cybersecurity",
        "top career prospects":
          "Web Developer, IT Consultant, Cybersecurity Specialist",
      },
      {
        "course name": "Chemical Engineering",
        "core focus": "Process Engineering, Chemical Reactions, Plant Design",
        "top career prospects":
          "Process Engineer, Quality Control Specialist, Research Scientist",
      },
      {
        "course name": "Aeronautical Engineering",
        "core focus": "Aerodynamics, Aircraft Design, Avionics",
        "top career prospects":
          "Aerospace Engineer, Aircraft Designer, Flight Analyst",
      },
      {
        "course name": "Biotechnology",
        "core focus":
          "Genetic Engineering, Biomedical Devices, Bioprocess Engineering",
        "top career prospects":
          "Biotechnologist, Research Scientist, Biomedical Engineer",
      },
      {
        "course name": "Automobile Engineering",
        "core focus":
          "Vehicle Dynamics, Engine Design, Manufacturing Processes",
        "top career prospects":
          "Automotive Engineer, Design Specialist, R&D Engineer",
      },
    ],
  };
  return (
    <>
      <div className=" both-side-padding !container mx-auto gap-5 flex flex-col md:flex-row mt-3 ">
        <div className=" md:flex-1 p-3 pb-6 rounded-lg bg-[var(--college-card-bg-color)]">
          {tabActiveTab === "Overview" && (
            <div>
              <h3 className="text-md font-semibold">B. Tech course overview</h3>
              <p>
                <span className="text-sm text-[var(--muted-color)] ">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Cmagni quia necessitatibus sed incidunt ab cumque velit,
                  libero adipisci quisquam neque, voluptatum quis aliquam ipsa
                  ad earum? Amet quod molestias repudiandae, asperiores cumque
                  optio vel pariatur odio illo. Rerum nulla sed quidem sit
                  expedita. At libero quibusdam pariatur ipsum cupiditate amet
                  officiis repellat odit reiciendis, magni soluta incidunt,
                  earum fugit, harum voluptatibus est eveniet accusamus.
                  Suscipit, voluptas molestiae magni facilis repudiandae, saepe
                  cum esse fuga aut eveniet doloribus vitae cupiditate
                  consequatur autem, fugit possimus!
                </span>
                <span className=" cursor-pointer ml-2  font-semibold gap-2 text-sm  text-[var(--active-color)] hover:underline underline-[var(--active-color)] transition-all duration-200 ease-in-out">
                  Read More
                </span>
              </p>
              <h3 className="text-md font-semibold mt-3 ">Content List</h3>
              <ul className="list-disc pl-8 text-sm text-[var(--muted-color)]">
                <li>
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut,
                  fuga?
                </li>
                <li>
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut,
                  fuga?
                </li>
                <li>
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut,
                  fuga?
                </li>
                <li>
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut,
                  fuga?
                </li>
                <li>
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut,
                  fuga?
                </li>
                <li>
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut,
                  fuga?
                </li>
                <li>
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut,
                  fuga?
                </li>
                <li>
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut,
                  fuga?
                </li>
                <li>
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut,
                  fuga?
                </li>
                <li>
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut,
                  fuga?
                </li>
                <li>
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut,
                  fuga?
                </li>
                <li>
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut,
                  fuga?
                </li>
              </ul>
            </div>
          )}
          {tabActiveTab === "Syllabus" && <MajorTable tableData={btechSyllabus} />}
          {tabActiveTab === "Fee Structure" && <MajorTable tableData={btechFeeStructure} />}
          {tabActiveTab === "Placement" && (
            <MajorTable tableData={placementDetails} />
          )}
          {tabActiveTab === "Popular Course" && (
            <MajorTable tableData={popularCourses} />
          )}
        </div>
        <div className=" md:w-[25%] py-3 pb-3 rounded-lg bg-[var(--college-card-bg-color)]">
          <h3 className="text-md px-3 mb-3 font-semibold capitalize ">
            Others Course Related
          </h3>
          <hr />
          {btechNews.map((news, index) => (
            <span key={index}>
              <div className="px-3 py-2">
                <h4 className="text-sm font-semibold">{news.title}</h4>
                <p className="text-sm text-[var(--muted-color)] leading-4 px-1 ">
                  {news.summary}
                </p>
                <p className="text-xs text-[var(--muted-color)] leading-4 text-right ">
                  {news.dateTime}
                </p>
              </div>
              <hr />
            </span>
          ))}
        </div>
      </div>
    </>
  )
}

export default CourseDetails
