"use client";
import dynamic from 'next/dynamic';

// Dynamically import components
const CollegeFeaturesCard = dynamic(() => import('@/components/CollegeFeaturesCard'));
const CollegeReviews = dynamic(() => import('@/components/CollegeReviews'));
const Confused = dynamic(() => import('@/components/Confused'));
const CourseListingCard = dynamic(() => import('@/components/CourseListingCard'));
const FacalityCard = dynamic(() => import('@/components/FacalityCard'));
const ImageGallery = dynamic(() => import('@/components/ImageGallery'));
const Chart = dynamic(() => import('@/components/MajorComponents/Chart'));
const CommentForm = dynamic(() => import('@/components/MajorComponents/CommentForm'));
const MajorAccordion = dynamic(() => import('@/components/MajorComponents/MajorAccordion'));
const MajorTable = dynamic(() => import('@/components/MajorComponents/MajorTable'));
const MajorTimeLine = dynamic(() => import('@/components/MajorComponents/MajorTimeLine'));
const FacilitiesCard = dynamic(() => import('./FacilitiesCard'));
const PopularCoursesWithPagination = dynamic(() => import('./PopularCoursesWithPagination'));

// Regular imports for other items
import { Progress } from "@/components/ui/progress";
import useAppStore from "@/Store/useAppStore";
import { ChevronDown, ChevronUp } from "lucide-react";
import { FaLongArrowAltRight, FaStar } from "react-icons/fa";
import { IoPrint } from "react-icons/io5";
import { MdKeyboardArrowRight, MdOutlineFileDownload } from "react-icons/md";
import ReactPlayer from "react-player";
import { parseArrayFromString, removeDoubleQuotes, sanitizeEditorHtml } from "../helperFuncions";
import { useState } from 'react';
import DOMPurify from "dompurify";

const CollegeDetailsTabContent = ({ collegeData, faqData }) => {
  const { tabActiveTab, setTabActiveTab } = useAppStore();
  const [viewAll, setViewAll] = useState(false);

  // Safe data extraction with fallbacks - API returns data directly, not nested under 'college'
  const collegeDetails = collegeData || {};
  const collegeCourseDetails = Array.isArray(collegeData?.courses) ? collegeData.courses : [];
  console.log({collegeCourseDetails})
  // Helper function to safely get values
  const safeGet = (value, fallback = "") => {
    if (value === null || value === undefined || value === "") return fallback;
    return value;
  };

  function generateUniversityDetails(universityData) {
    // Safely get college name with fallback
    const collegeName = removeDoubleQuotes(universityData?.college_name) || "College";
    const highlightKey = `${collegeName.toLowerCase()} highlights`;

    /**
     * Helper function to clean input values:
     * - Removes double quotes
     * - Trims whitespace
     * - Returns an empty string if the input is falsy or empty
     */
    function cleanValue(input) {
      if (!input) return ""; // Return empty string for falsy values
      return String(input).replace(/"/g, "").trim();
    }

    // Format placement packages
    const formatPackage = (value) => {
      if (!value) return "";
      const numValue = parseFloat(value);
      if (isNaN(numValue)) return cleanValue(value);
      // Convert to lakhs if needed
      if (numValue >= 100000) {
        return `₹${(numValue / 100000).toFixed(2)} LPA`;
      }
      return `₹${numValue.toLocaleString()}`;
    };

    // Define the rows with particulars and dynamic values
    const rows = [
      {
        particulars: "Popular Name",
        [highlightKey]: cleanValue(universityData?.popular_name),
      },
      {
        particulars: "Short Name",
        [highlightKey]: cleanValue(universityData?.short_name),
      },
      {
        particulars: "Established Year",
        [highlightKey]: cleanValue(universityData?.established_year),
      },
      {
        particulars: "Type of Institute",
        [highlightKey]: cleanValue(universityData?.type_of_college),
      },
      {
        particulars: "Popular Courses",
        [highlightKey]: cleanValue(universityData?.popular_courses),
      },
      {
        particulars: "Average Placement Package",
        [highlightKey]: formatPackage(universityData?.avg_placement_package),
      },
      {
        particulars: "Highest Placement Package",
        [highlightKey]: formatPackage(universityData?.highest_placement_package),
      },
      {
        particulars: "Placement Percentage",
        [highlightKey]: universityData?.placement_percentage ? `${universityData.placement_percentage}%` : "",
      },
      {
        particulars: "Campus Size",
        [highlightKey]: cleanValue(universityData?.campus_size),
      },
      {
        particulars: "Approved By",
        [highlightKey]: cleanValue(universityData?.approved_by),
      },
      {
        particulars: "Recognized By",
        [highlightKey]: cleanValue(universityData?.recognized_by),
      },
      {
        particulars: "Fee Range",
        [highlightKey]: cleanValue(universityData?.fee_range),
      },
      {
        particulars: "College Locality",
        [highlightKey]: cleanValue(universityData?.college_locality),
      },
      {
        particulars: "Contact Number",
        [highlightKey]: cleanValue(universityData?.contact_number) || "+91-9117000077",
      },
      {
        particulars: "NAAC Grade",
        [highlightKey]: cleanValue(universityData?.naac_grade),
      },
      {
        particulars: "Affiliated With",
        [highlightKey]: cleanValue(universityData?.affiliated_with),
      },
      {
        particulars: "State Rank",
        [highlightKey]: universityData?.state_rank ? `#${universityData.state_rank}` : "",
      },
      {
        particulars: "Exams for Admission",
        [highlightKey]: cleanValue(universityData?.exams_for_admission),
      },
      {
        particulars: "Website",
        [highlightKey]: cleanValue(universityData?.college_website_url),
      },
    ];

    // Filter out rows with empty values in the highlight column
    const filteredRows = rows.filter((row) => row[highlightKey]);

    // Return the structured data with headings and rows
    return {
      heading: `${collegeName} Highlights: ${new Date().getFullYear()}`,
      description: `A comprehensive overview of ${collegeName}'s key features and highlights to assist prospective students in making informed decisions.`,
      columns: ["Particulars", `${collegeName} Highlights`],
      rows: filteredRows,
    };
  }

  // Only generate university details if we have college data
  const universityDetails = collegeDetails?.college_name 
    ? generateUniversityDetails(collegeDetails)
    : null;

  const eligibleByCourse = {
    heading: "NIT Patna Eligibility and Fee Structure : 2024",
    description:
      "Comprehensive details about the eligibility criteria and annual fee structure for courses offered at NIT Patna.",
    columns: ["Course", "Eligibility Criteria", "Fee (per year)"],
    rows: [
      {
        course: "B.Tech",
        "eligibility criteria": "10+2 with JEE Main qualification.",
        "fee (per year)": "₹1,62,500",
      },
      {
        course: "M.Tech",
        "eligibility criteria": "B.Tech with GATE qualification.",
        "fee (per year)": "₹1,10,000",
      },
      {
        course: "MBA",
        "eligibility criteria": "Graduation with CAT qualification.",
        "fee (per year)": "₹1,20,000",
      },
      {
        course: "Ph.D.",
        "eligibility criteria": "Master's degree with GATE/NET qualification.",
        "fee (per year)": "₹50,000",
      },
      {
        course: "Diploma",
        "eligibility criteria": "10th pass with relevant entrance test.",
        "fee (per year)": "₹35,000",
      },
      {
        course: "Certification Programs",
        "eligibility criteria":
          "Varies by program; basic qualifications required.",
        "fee (per year)": "₹15,000 - ₹50,000",
      },
    ],
  };
  const seatIntakeByCourse = {
    heading: "NIT Patna Seat Intake : 2024",
    description:
      "Details of seat intake for various courses offered at NIT Patna to assist prospective students in understanding the availability of seats.",
    columns: ["Course", "Seat Intake"],
    rows: [
      {
        course: "B.Tech",
        "seat intake": "830",
      },
      {
        course: "M.Tech",
        "seat intake": "150",
      },
      {
        course: "MBA",
        "seat intake": "60",
      },
      {
        course: "Ph.D.",
        "seat intake": "50",
      },
      {
        course: "Diploma",
        "seat intake": "40",
      },
      {
        course: "Certification Programs",
        "seat intake": "Varies by program",
      },
    ],
  };

  const popularCollegeCards = [
    {
      logo: "https://example.com/logos/college1.png",
      name: "Indian Institute of Technology, Bombay",
      desc: "One of India's top engineering institutes, offering world-class education and research opportunities.",
      location: "Mumbai, Maharashtra",
      estd: 1958,
      rating: 5,
      reviews: 950,
    },
    {
      logo: "https://example.com/logos/college2.png",
      name: "Delhi University",
      desc: "Renowned for its academic excellence and cultural diversity, offering courses in arts, science, and commerce.",
      location: "New Delhi, Delhi",
      estd: 1922,
      rating: 4,
      reviews: 850,
    },
    {
      logo: "https://example.com/logos/college3.png",
      name: "Indian Institute of Management, Ahmedabad",
      desc: "A premier management institute shaping the business leaders of tomorrow with innovative programs.",
      location: "Ahmedabad, Gujarat",
      estd: 1961,
      rating: 5,
      reviews: 900,
    },
    {
      logo: "https://example.com/logos/college4.png",
      name: "Jawaharlal Nehru University",
      desc: "Known for its strong focus on research and interdisciplinary studies in arts, sciences, and international studies.",
      location: "New Delhi, Delhi",
      estd: 1969,
      rating: 4,
      reviews: 750,
    },
    {
      logo: "https://example.com/logos/college5.png",
      name: "All India Institute of Medical Sciences",
      desc: "India's leading medical institution providing top-notch healthcare education and research facilities.",
      location: "New Delhi, Delhi",
      estd: 1956,
      rating: 5,
      reviews: 1000,
    },
    {
      logo: "https://example.com/logos/college6.png",
      name: "National Institute of Technology, Trichy",
      desc: "A top engineering college offering quality technical education and extensive research opportunities.",
      location: "Tiruchirappalli, Tamil Nadu",
      estd: 1964,
      rating: 4,
      reviews: 800,
    },
    {
      logo: "https://example.com/logos/college7.png",
      name: "Banaras Hindu University",
      desc: "A prestigious institution fostering education in a wide array of disciplines with a rich cultural heritage.",
      location: "Varanasi, Uttar Pradesh",
      estd: 1916,
      rating: 4,
      reviews: 600,
    },
    {
      logo: "https://example.com/logos/college8.png",
      name: "Christ University",
      desc: "A leading private university offering holistic education with a focus on values and ethics.",
      location: "Bengaluru, Karnataka",
      estd: 1969,
      rating: 4,
      reviews: 700,
    },
    {
      logo: "https://example.com/logos/college9.png",
      name: "Vellore Institute of Technology",
      desc: "A highly ranked private engineering institute with state-of-the-art infrastructure and global collaborations.",
      location: "Vellore, Tamil Nadu",
      estd: 1984,
      rating: 4,
      reviews: 850,
    },
    {
      logo: "https://example.com/logos/college10.png",
      name: "Symbiosis International University",
      desc: "A hub of international education fostering global competence with a wide range of programs.",
      location: "Pune, Maharashtra",
      estd: 2002,
      rating: 4,
      reviews: 780,
    },
  ];

  const admissionProcess = [
    "Application",
    "Examination",
    "Selection",
    "Documentation",
    "Payment",
  ];

  const collegeFeatures = [
    {
      name: "Infrastructure",
      rating: 4.6,
    },
    {
      name: "Campus",
      rating: 3.5,
    },
    {
      name: "Faculty",
      rating: 5,
    },
    {
      name: "College Life",
      rating: 4.3,
    },
  ];

  const collegeReviewCards = [
    // Academics Reviews
    {
      id: 1,
      img: "https://example.com/review1.jpg",
      name: "Aman Kumar",
      date: "2024-03-12",
      rating: 4.5,
      category: "Academics",
      branch: "Computer Science Engineering",
      course: "B.Tech",
      desc: "The academic curriculum is well-structured and focuses on practical learning. The professors are supportive and knowledgeable.",
    },
    {
      id: 2,
      img: "https://example.com/review2.jpg",
      name: "Nidhi Sharma",
      date: "2024-03-10",
      rating: 4.7,
      category: "Academics",
      branch: "Electronics and Communication",
      course: "B.Tech",
      desc: "Faculty members are highly experienced and provide ample resources for study. The labs are well-equipped.",
    },
    {
      id: 3,
      img: "https://example.com/review3.jpg",
      name: "Ravi Verma",
      date: "2024-03-08",
      rating: 4.3,
      category: "Academics",
      branch: "Mechanical Engineering",
      course: "B.Tech",
      desc: "Regular seminars and workshops help in gaining industry insights. Great focus on conceptual clarity.",
    },
    {
      id: 4,
      img: "https://example.com/review4.jpg",
      name: "Simran Gupta",
      date: "2024-03-05",
      rating: 4.6,
      category: "Academics",
      branch: "Civil Engineering",
      course: "B.Tech",
      desc: "Curriculum includes the latest advancements in technology and provides a strong foundation for research.",
    },
    {
      id: 5,
      img: "https://example.com/review5.jpg",
      name: "Rajesh Mehta",
      date: "2024-03-02",
      rating: 4.2,
      category: "Academics",
      branch: "Information Technology",
      course: "B.Tech",
      desc: "The college conducts frequent exams and assessments, which keep students on track and focused.",
    },

    // Placements Reviews
    {
      id: 6,
      img: "https://example.com/review6.jpg",
      name: "Priya Sharma",
      date: "2024-03-04",
      rating: 4.8,
      category: "Placements",
      branch: "Computer Science Engineering",
      course: "M.Tech",
      desc: "NIT Patna has excellent placement opportunities, with top recruiters visiting the campus. The placement cell is very active and helpful.",
    },
    {
      id: 7,
      img: "https://example.com/review7.jpg",
      name: "Ankit Singh",
      date: "2024-03-02",
      rating: 4.6,
      category: "Placements",
      branch: "Mechanical Engineering",
      course: "B.Tech",
      desc: "The college ensures good placement training and mock interviews. Most students are placed in top companies.",
    },
    {
      id: 8,
      img: "https://example.com/review8.jpg",
      name: "Neha Jha",
      date: "2024-02-28",
      rating: 4.4,
      category: "Placements",
      branch: "Civil Engineering",
      course: "B.Tech",
      desc: "The placement percentage is consistently high, and companies from various industries come for hiring.",
    },
    {
      id: 9,
      img: "https://example.com/review9.jpg",
      name: "Ravi Kumar",
      date: "2024-02-25",
      rating: 4.7,
      category: "Placements",
      branch: "Electronics and Communication",
      course: "B.Tech",
      desc: "The college provides internships in reputed companies, which later convert into full-time offers.",
    },
    {
      id: 10,
      img: "https://example.com/review10.jpg",
      name: "Sneha Roy",
      date: "2024-02-20",
      rating: 4.5,
      category: "Placements",
      branch: "Information Technology",
      course: "B.Tech",
      desc: "The alumni network is strong, which helps in connecting with companies for job opportunities.",
    },

    // Infrastructure Reviews
    {
      id: 11,
      img: "https://example.com/review11.jpg",
      name: "Vikash Yadav",
      date: "2024-02-15",
      rating: 4.6,
      category: "Infrastructure",
      branch: "Computer Science Engineering",
      course: "B.Tech",
      desc: "The campus is well-maintained with modern facilities and high-speed internet access across all buildings.",
    },
    {
      id: 12,
      img: "https://example.com/review12.jpg",
      name: "Shivam Gupta",
      date: "2024-02-10",
      rating: 4.8,
      category: "Infrastructure",
      branch: "Mechanical Engineering",
      course: "M.Tech",
      desc: "Hostels are spacious, and the mess food quality is decent. The library is well-stocked with academic resources.",
    },
    {
      id: 13,
      img: "https://example.com/review13.jpg",
      name: "Preeti Kumari",
      date: "2024-02-08",
      rating: 4.4,
      category: "Infrastructure",
      branch: "Civil Engineering",
      course: "B.Tech",
      desc: "The college has state-of-the-art labs, sports facilities, and clean surroundings, making it a great place to study.",
    },

    // Extracurricular Activities
    {
      id: 14,
      img: "https://example.com/review14.jpg",
      name: "Ajay Mehta",
      date: "2024-02-05",
      rating: 4.9,
      category: "Extracurricular",
      branch: "Electronics and Communication",
      course: "B.Tech",
      desc: "There are numerous clubs for cultural, technical, and sports activities, making campus life vibrant and engaging.",
    },
    {
      id: 15,
      img: "https://example.com/review15.jpg",
      name: "Ritu Verma",
      date: "2024-02-01",
      rating: 4.6,
      category: "Extracurricular",
      branch: "Information Technology",
      course: "B.Tech",
      desc: "Hackathons and fests are organized regularly, which help in networking with peers and industry experts.",
    },

    // Research & Collaborations
    {
      id: 16,
      img: "https://example.com/review16.jpg",
      name: "Siddharth Anand",
      date: "2024-01-30",
      rating: 4.7,
      category: "Research",
      branch: "Computer Science Engineering",
      course: "Ph.D.",
      desc: "The research opportunities are excellent, with well-funded projects and access to the latest technologies.",
    },
    {
      id: 17,
      img: "https://example.com/review17.jpg",
      name: "Megha Patel",
      date: "2024-01-28",
      rating: 4.8,
      category: "Research",
      branch: "Electronics and Communication",
      course: "M.Tech",
      desc: "Professors actively encourage research, and there are strong collaborations with top universities worldwide.",
    },
    {
      id: 18,
      img: "https://example.com/review18.jpg",
      name: "Rahul Yadav",
      date: "2024-01-24",
      rating: 4.7,
      category: "Research",
      branch: "Mechanical Engineering",
      course: "B.Tech",
      desc: "Good exposure to real-world projects and support for research publications in international journals.",
    },
    {
      id: 19,
      img: "https://example.com/review19.jpg",
      name: "Aditi Tiwari",
      date: "2024-01-20",
      rating: 4.5,
      category: "Research",
      branch: "Civil Engineering",
      course: "B.Tech",
      desc: "The college provides grants for innovative research, making it easier for students to work on groundbreaking ideas.",
    },
  ];

  const dummyArray = [
    "Lorem ipsum dolor sit amet consectetur adipisicing elit",
    "Lorem ipsum dolor sit amet consectetur adipisicing elit",
    "Lorem ipsum dolor sit amet consectetur adipisicing elit",
    "Lorem ipsum dolor sit amet consectetur adipisicing elit",
  ];

  const placementComparison = {
    heading: "Placement Comparison: NIT Patna vs Other Top Colleges (2025)",
    description:
      "A detailed comparison of placement statistics between NIT Patna and other leading engineering colleges in India for the 2025 placement season.",
    columns: [
      "College",
      "Highest Package",
      "Average Package",
      "Placement Rate",
    ],
    rows: [
      {
        college: "NIT Patna",
        "highest package": "₹50 LPA",
        "average package": "₹8.2 LPA",
        "placement rate": "90%",
      },
      {
        college: "IIT Bombay",
        "highest package": "₹3.2 Cr (International)",
        "average package": "₹25 LPA",
        "placement rate": "95%",
      },
      {
        college: "NIT Trichy",
        "highest package": "₹60 LPA",
        "average package": "₹12 LPA",
        "placement rate": "92%",
      },
      {
        college: "BITS Pilani",
        "highest package": "₹2 Cr (International)",
        "average package": "₹14 LPA",
        "placement rate": "93%",
      },
      {
        college: "IIT Kharagpur",
        "highest package": "₹2.6 Cr (International)",
        "average package": "₹20 LPA",
        "placement rate": "94%",
      },
      {
        college: "NIT Surathkal",
        "highest package": "₹50 LPA",
        "average package": "₹10 LPA",
        "placement rate": "90%",
      },
    ],
  };
  const courseWisePlacement = {
    heading: "NIT Patna Course-wise Placement Details : 2025",
    description:
      "Detailed course-wise placement particulars, including highest and average packages offered during the 2025 placement season at NIT Patna.",
    columns: [
      "Course",
      "Placement Particulars",
      "Highest Package",
      "Average Package",
    ],
    rows: [
      {
        course: "B.Tech (CSE)",
        "placement particulars":
          "Top recruiters: Google, Amazon, Microsoft, TCS.",
        "highest package": "₹50 LPA",
        "average package": "₹15 LPA",
      },
      {
        course: "B.Tech (ECE)",
        "placement particulars":
          "Top recruiters: Qualcomm, Texas Instruments, Bosch.",
        "highest package": "₹30 LPA",
        "average package": "₹10 LPA",
      },
      {
        course: "B.Tech (ME)",
        "placement particulars": "Top recruiters: Tata Motors, Mahindra, L&T.",
        "highest package": "₹22 LPA",
        "average package": "₹8 LPA",
      },
      {
        course: "B.Tech (EE)",
        "placement particulars": "Top recruiters: NTPC, Adani, Siemens.",
        "highest package": "₹25 LPA",
        "average package": "₹9 LPA",
      },
      {
        course: "MBA",
        "placement particulars":
          "Top recruiters: Deloitte, EY, Cognizant, ICICI Bank.",
        "highest package": "₹20 LPA",
        "average package": "₹10 LPA",
      },
      {
        course: "M.Tech (CSE)",
        "placement particulars": "Top recruiters: Amazon, Wipro, Infosys.",
        "highest package": "₹30 LPA",
        "average package": "₹12 LPA",
      },
      {
        course: "M.Tech (ECE)",
        "placement particulars": "Top recruiters: Samsung, Bosch, Philips.",
        "highest package": "₹28 LPA",
        "average package": "₹11 LPA",
      },
      {
        course: "Ph.D.",
        "placement particulars":
          "Research roles in top tech firms and universities.",
        "highest package": "₹20 LPA",
        "average package": "₹8 LPA",
      },
    ],
  };


  // Safely sanitize HTML content
  const safeHtml = collegeDetails?.document_required 
    ? DOMPurify.sanitize(collegeDetails.document_required)
    : "";

  console.log("collegeDetails", collegeDetails);

  return (
    <>
      {(tabActiveTab === "Info" || tabActiveTab === "Course & Fee") && (
        <div>
          {tabActiveTab === "Info" && (
            <>
              <div className="relative rounded-md overflow-hidden bg-white p-2">
                <button
                  onClick={() => window.print()}
                  title="Print Page"
                  className=" flex items-center gap-1 text-xs absolute top-0 right-0 px-3 bg-[#000000c2] hover:bg-black  transition-all duration-150 ease-in-out rounded-bl-md   py-1 text-white"
                >
                  Print <IoPrint />
                </button>

                <h3 data-aos="fade-right" className="text-lg  font-bold">
                  About {removeDoubleQuotes(collegeDetails?.college_name) || "College"}
                </h3>
                {collegeDetails?.about_college ? (
                  <div className=" mt-1   overflow-hidden">
                    <div
                      className={`prose prose-p:text-sm text-sm mb-2 ${!viewAll && "line-clamp-6"
                        } max-w-none `}
                      dangerouslySetInnerHTML={{
                        __html: sanitizeEditorHtml(
                          collegeDetails.about_college
                        ),
                      }}
                    />
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 mt-2">
                    Information about this college will be updated soon.
                  </p>
                )}

                  {collegeDetails?.about_college && (
                    <div
                      className={`absolute  bottom-0 w-full  ${!viewAll &&
                        "bg-gradient-to-t from-white  to-transparent  h-[80%] left-0"
                        }`}
                    >
                      <button
                        onClick={() => setViewAll(!viewAll)}
                        className={` flex justify-center items-center gap-[1px] absolute bottom-[2px] ${viewAll ? "right-2 bottom-2" : "left-[calc(50%-27px)]"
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
                  )}
              </div>
              {universityDetails && (
                <div className="py-3 px-2 my-5 rounded-lg bg-white">
                  <MajorTable tableData={universityDetails} />
                </div>
              )}

              {(collegeDetails?.facilities?.length > 0 || collegeDetails?.facility_name) && (
                <div className="py-3 px-2 my-5 rounded-md">
                  <h3 data-aos="fade-right" className="text-lg  font-bold">
                    <span className=" text-[var(--active-color)] ">Facility</span>{" "}
                    of College
                  </h3>

                  <FacilitiesCard object={collegeDetails?.facilities || collegeDetails?.facility_name} />
                </div>
              )}

              <div className="h-[200px] rounded-md overflow-hidden my-5 w-full">
                <img
                  loading="lazy"
                  src="/Ad_img/college-details-info.png"
                  alt="ads"
                  className="h-full w-full grayscale-[.5] object-cover"
                />
              </div>
              {collegeCourseDetails && collegeCourseDetails.length > 0 && (
                <>
                  {collegeCourseDetails.slice(0, 3).map((course, index) => (
                    <CourseListingCard key={index} object={course} />
                  ))}
                  {collegeCourseDetails.length > 3 && (
                    <div className="flex justify-center items-center">
                      <button
                        onClick={() => setTabActiveTab("Course & Fee")}
                        className="py-2 px-3 text-sm border hover:border-[var(--active-color)] text-[var(--active-color)] bg-white hover:text-white hover:bg-[var(--active-color)] shadow-lg  hover:shadow-[var(--active-color)] font-semibold rounded-lg transition-all duration-200 ease-in-out capitalize"
                      >
                        View All Courses
                      </button>
                    </div>
                  )}
                </>
              )}
            </>
          )}
          {tabActiveTab === "Course & Fee" && (
            <>
              {collegeCourseDetails && collegeCourseDetails.length > 0 ? (
                <>
                  <h3
                    data-aos="fade-right"
                    className="text-lg  font-bold mt-5 mb-3"
                  >
                    {removeDoubleQuotes(collegeDetails?.college_name) || "College"}{" "}
                    <span className=" text-[var(--active-color)] ">Popular</span>{" "}
                    Courses
                  </h3>
                  {collegeDetails?.short_description && (
                    <p className="text-sm text-[var(--muted-color)] ">
                      {removeDoubleQuotes(collegeDetails.short_description)}
                    </p>
                  )}
                  <PopularCoursesWithPagination object={collegeCourseDetails} />
                </>
              ) : (
                <div className="bg-white p-6 rounded-lg text-center">
                  <p className="text-gray-500">Course information will be updated soon.</p>
                </div>
              )}
            </>
          )}

          {/* <div className="bg-white mt-5 rounded-lg py-3">
            <h3 data-aos="fade-right" className="text-lg  font-bold  px-2">
              Similar{" "}
              <span className=" text-[var(--active-color)] ">Colleges</span>{" "}
            </h3>
            {popularCollegeCards.slice(0, 4).map((college, index) => (
              <span key={index}>
                <PopularCollegeCard object={college} />
              </span>
            ))}
            <div className="flex justify-center mt-5 my-4">
              <Link
                data-aos="fade-up"
                href={`/colleges`}
                className="shadow-md text-[var(--active-color)] border-[var(--active-color)] hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] flex gap-2 items-center rounded-full px-3 text-xs font-semibold border py-2"
              >
                View More{" "}
                <span className="text-sm">
                  <MdKeyboardArrowRight />
                </span>
              </Link>
            </div>
          </div> */}
          {tabActiveTab === "Info" && false && (
            <>
              <div
                data-aos="fade-up"
                className="h-[200px] rounded-md overflow-hidden my-5 w-full"
              >
                <img
                  loading="lazy"
                  src="/Ad_img/college-details-info.png"
                  alt="ads"
                  className="h-full w-full grayscale-[.5] object-cover"
                />
              </div>
              <div className="bg-white px-2 py-3  rounded-lg">
                <h3 data-aos="fade-right" className="text-lg  font-bold">
                  Know More About{" "}
                  <span className=" text-[var(--active-color)] ">
                    NIT Patna
                  </span>
                </h3>
                <p
                  data-aos="fade-up"
                  className="text-sm text-[var(--muted-color)] "
                >
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Cmagni quia necessitatibus sed cumque optio vel pariatur odio
                  illo. Rerribus vitae cupiditate consequatur autem, fugit
                  possimus!
                </p>
                <div
                  data-aos="fade-up"
                  className="flex gap-2  flex-wrap md:gap-3 text-[var(--active-color)] mt-3 "
                >
                  <button className="shadow-md hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] flex gap-2 items-center rounded-full px-3 text-xs font-semibold border py-2">
                    Download Brochure{" "}
                    <span className="text-sm">
                      <MdOutlineFileDownload />
                    </span>
                  </button>
                  <button className="shadow-md hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] flex gap-2 items-center rounded-full px-3 text-xs font-semibold border py-2">
                    View Facilities{" "}
                    <span className="text-sm">
                      <MdKeyboardArrowRight />
                    </span>
                  </button>
                  <button className="shadow-md hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] flex gap-2 items-center rounded-full px-3 text-xs font-semibold border py-2">
                    View Courses{" "}
                    <span className="text-sm">
                      <MdKeyboardArrowRight />
                    </span>
                  </button>
                  <button className="shadow-md hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] flex gap-2 items-center rounded-full px-3 text-xs font-semibold border py-2">
                    Placements{" "}
                    <span className="text-sm">
                      <MdKeyboardArrowRight />
                    </span>
                  </button>
                  <button className="shadow-md hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] flex gap-2 items-center rounded-full px-3 text-xs font-semibold border py-2">
                    Activities{" "}
                    <span className="text-sm">
                      <MdKeyboardArrowRight />
                    </span>
                  </button>
                </div>
              </div>
            </>
          )}

          <Confused />

          {tabActiveTab === "Info" && (
            <>
              {collegeDetails?.eligibility && removeDoubleQuotes(collegeDetails.eligibility) && (
                <div className="mb-5 rounded-md bg-white p-2">
                  <h3 data-aos="fade-right" className="text-lg  font-bold ">
                    <span className=" text-[var(--active-color)] ">
                      Eligibility
                    </span>{" "}
                    Criteria
                  </h3>
                  <div
                    dangerouslySetInnerHTML={{
                      __html: sanitizeEditorHtml(
                        collegeDetails.eligibility
                      ),
                    }}
                  />
                </div>
              )}
              {collegeDetails?.document_required && removeDoubleQuotes(collegeDetails.document_required) && (
                <div className="mb-5 rounded-md bg-white p-2">
                  <h3 data-aos="fade-right" className="text-lg  font-bold ">
                    <span className=" text-[var(--active-color)] ">
                      Documents
                    </span>{" "}
                    Required For Admission
                  </h3>

                  <div
                    dangerouslySetInnerHTML={{
                      __html: safeHtml
                    }}
                  />
                </div>
              )}

              {(collegeDetails?.admission_process || admissionProcess.length > 0) && (
                <div className="mb-5 rounded-md bg-white p-2">
                  <h3 data-aos="fade-right" className="text-lg  font-bold">
                    <span className=" text-[var(--active-color)] ">
                      Admission
                    </span>{" "}
                    Process
                  </h3>
                  {collegeDetails?.admission_process && removeDoubleQuotes(collegeDetails.admission_process) && (
                    <div
                      dangerouslySetInnerHTML={{
                        __html: sanitizeEditorHtml(
                          collegeDetails.admission_process
                        ),
                      }}
                    />
                  )}
                  <MajorTimeLine object={admissionProcess} />
                </div>
              )}
              {/* <div className="mb-5 bg-white px-2 py-3 rounded-lg ">
                <h3 data-aos="fade-right" className="text-lg  font-bold ">
                  colleges/University{" "}
                  <span className=" text-[var(--active-color)] ">
                    Invornment
                  </span>{" "}
                </h3>
                <p
                  data-aos="fade-up"
                  className="text-[var(--muted-color)] mb-3 text-sm"
                >
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Accusamus minus officiis quis esse facilis corporis eos autem
                  quos tenetur, sunt culpa dolorem eveniet asperiores eius
                  eligendi, enim maiores cupiditate magnam.
                </p>
                <ul className="list-disc text-[var(--muted-color)] pl-6 text-sm">
                  <ListMap object={dummyArray} />
                </ul>
              </div> */}
              <div className="h-[200px] rounded-md overflow-hidden my-5 w-full">
                <img
                  loading="lazy"
                  src="/Ad_img/college-details-info.png"
                  alt="ads"
                  className="h-full w-full grayscale-[.5] object-cover"
                />
              </div>

              {collegeDetails?.why_to_take_admission && (
                <div className="mb-5 bg-white px-2 py-3 rounded-lg ">
                  <h3 data-aos="fade-right" className="text-lg  font-bold ">
                    Why Study in{" "}
                    {removeDoubleQuotes(collegeDetails?.college_name) || "this College"} ?
                  </h3>
                  {typeof collegeDetails.why_to_take_admission === 'string' ? (
                    <div
                      dangerouslySetInnerHTML={{
                        __html: sanitizeEditorHtml(
                          collegeDetails.why_to_take_admission
                        ),
                      }}
                    />
                  ) : Array.isArray(parseArrayFromString(collegeDetails.why_to_take_admission)) ? (
                    <ul className="list-disc pl-6 text-sm text-gray-700 space-y-2 mt-3">
                      {parseArrayFromString(collegeDetails.why_to_take_admission).map((reason, index) => (
                        <li key={index}>{reason}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              )}
              {/* <div className="mb-5 bg-white px-2 py-3 rounded-lg ">
                <h3 data-aos="fade-right" className="text-lg  font-bold ">
                  Student life : Hostel & Facilities !
                </h3>
                <p
                  data-aos="fade-up"
                  className="text-[var(--muted-color)] mb-3 text-sm"
                >
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Accusamus minus officiis quis esse facilis corporis eos autem
                  quos tenetur, sunt culpa dolorem eveniet asperiores eius
                  eligendi, enim maiores cupiditate magnam.
                </p>
                <ul className="list-disc text-[var(--muted-color)] pl-6 text-sm">
                  <ListMap object={dummyArray} />
                </ul>
              </div> */}
            </>
          )}
        </div>
      )}

      {tabActiveTab === "Admissions" && (
        <>
          {collegeDetails?.eligibility && removeDoubleQuotes(collegeDetails.eligibility) && (
            <div className="mb-5 rounded-md bg-white p-2">
              <h3 data-aos="fade-right" className="text-lg  font-bold ">
                <span className=" text-[var(--active-color)] ">
                  Eligibility
                </span>{" "}
                Criteria
              </h3>
              <div
                dangerouslySetInnerHTML={{
                  __html: sanitizeEditorHtml(
                    collegeDetails.eligibility
                  ),
                }}
              />
            </div>
          )}
          {safeHtml && (
            <div className="mb-5 rounded-md bg-white p-2">
              <h3 data-aos="fade-right" className="text-lg  font-bold ">
                <span className=" text-[var(--active-color)] ">Documents</span>{" "}
                Required For Admission
              </h3>

              <div
                dangerouslySetInnerHTML={{
                  __html: safeHtml,
                }}
              />
            </div>
          )}
          {(collegeDetails?.admission_process || admissionProcess.length > 0) && (
            <div className="rounded-md bg-white p-2">
              <h3 data-aos="fade-right" className="text-lg  font-bold mt-3">
                <span className=" text-[var(--active-color)] ">Admission</span>{" "}
                Process
              </h3>
              {collegeDetails?.admission_process && removeDoubleQuotes(collegeDetails.admission_process) && (
                <div
                  dangerouslySetInnerHTML={{
                    __html: sanitizeEditorHtml(
                      collegeDetails.admission_process
                    ),
                  }}
                />
              )}
              <MajorTimeLine object={admissionProcess} />
            </div>
          )}
          {universityDetails && (
            <div className="py-3 px-2 my-5 rounded-lg bg-white">
              <MajorTable tableData={universityDetails} />
            </div>
          )}
          <div className="py-3 px-2 my-5 rounded-lg bg-white">
            <MajorTable tableData={eligibleByCourse} />
          </div>
          <div className="py-3 px-2 my-5 rounded-lg bg-white">
            <MajorTable tableData={seatIntakeByCourse} />
          </div>

        </>
      )}
      {tabActiveTab === "Placement" && (
        <>
          {universityDetails && (
            <div className="py-3 px-2 my-5 rounded-lg bg-white">
              <MajorTable tableData={universityDetails} />
            </div>
          )}
          {collegeDetails?.placement && removeDoubleQuotes(collegeDetails.placement) && (
            <div className="py-3 px-2 my-5 rounded-lg custom-table bg-white">
              <div
                className=" prose-p:text-lg prose-p:font-semibold prose-table:mt-3"
                dangerouslySetInnerHTML={{
                  __html: sanitizeEditorHtml(collegeDetails.placement),
                }}
              />
            </div>
          )}
          {collegeDetails?.placements && removeDoubleQuotes(collegeDetails.placements) && (
            <div className="py-3 px-2 my-5 rounded-lg bg-white">
              <div className="custom-table">
                <div
                  dangerouslySetInnerHTML={{
                    __html: sanitizeEditorHtml(collegeDetails.placements),
                  }}
                />
              </div>
            </div>
          )}
          {!collegeDetails?.placement && !collegeDetails?.placements && (
            <div className="py-3 px-2 my-5 rounded-lg bg-white">
              <p className="text-center text-gray-500">Placement information will be updated soon.</p>
            </div>
          )}
          <div className="py-3 px-2 my-5 rounded-lg bg-white">
            <MajorTable tableData={placementComparison} />
          </div>
          <div className="py-3 px-2 my-5 rounded-lg bg-white">
            <MajorTable tableData={courseWisePlacement} />
          </div>
        </>
      )}
      {tabActiveTab === "Cutoff" && (
        <div data-aos="fade-up" className="mb-5">
          <Chart />
        </div>
      )}
      {tabActiveTab === "Faculty" && (
        <div>
          {collegeDetails?.faculty_details && parseArrayFromString(collegeDetails.faculty_details)?.length > 0 ? (
            <>
              <h1 data-aos="fade-right" className="text-xl font-bold  mb-3 ">
                {removeDoubleQuotes(collegeDetails?.college_name) || "College"} Faculties
              </h1>
              <div className="grid grid-cols-1 md:grid-cols-3 w-full mb-3 gap-3">
                {parseArrayFromString(collegeDetails.faculty_details).map(
                  (faculty, index) => (
                    <FacalityCard key={index} object={faculty} />
                  )
                )}
              </div>
            </>
          ) : (
            <div className="bg-white p-6 rounded-lg text-center">
              <p className="text-gray-500">Faculty information will be updated soon.</p>
            </div>
          )}
        </div>
      )}
      {tabActiveTab === "Hostel & Campus" && (
        <div>
          {collegeDetails?.hotel_details && removeDoubleQuotes(collegeDetails.hotel_details) ? (
            <div className="custom-table bg-white py-3 px-2 rounded-md mb-5">
              <div
                className=" prose-p:text-sm"
                dangerouslySetInnerHTML={{
                  __html: sanitizeEditorHtml(
                    collegeDetails.hotel_details
                  ),
                }}
              />
            </div>
          ) : (
            <div className="bg-white p-6 rounded-lg text-center">
              <p className="text-gray-500">Hostel & Campus information will be updated soon.</p>
            </div>
          )}
        </div>
      )}
      {tabActiveTab === "Scholarship" && (
        <div>
          {collegeDetails?.scholarship && removeDoubleQuotes(collegeDetails.scholarship) ? (
            <div className="py-3 px-2 mb-5 rounded-lg bg-white">
              <div
                className="custom-table prose-p:text-sm"
                dangerouslySetInnerHTML={{
                  __html: sanitizeEditorHtml(collegeDetails.scholarship),
                }}
              />
            </div>
          ) : (
            <div className="bg-white p-6 rounded-lg text-center">
              <p className="text-gray-500">Scholarship information will be updated soon.</p>
            </div>
          )}
        </div>
      )}
      {/* {tabActiveTab === "News" && (
        <div
          data-aos="fade-up"
          className="grid grid-cols-1 md:grid-cols-2 w-full mb-3 gap-6"
        >
          {nitPatnaNews.map((news, index) => (
            <NewsCard key={index} object={news} className={"h-[320px]"} />
          ))}
        </div>
      )} */}

      {(tabActiveTab !== "Review" || tabActiveTab === "Gallery") && (
        <>
          {collegeDetails?.college_video_url && removeDoubleQuotes(collegeDetails.college_video_url) && (
            <div className="w-full  h-[300px] bg-white rounded-lg overflow-hidden ">
              <ReactPlayer
                width="100%"
                height="100%"
                url={removeDoubleQuotes(collegeDetails.college_video_url)}
                config={{
                  youtube: {
                    playerVars: { showinfo: 1 },
                    rel: 0,
                  },
                }}
                light={
                  collegeDetails?.banner ? (
                    <img
                      src={removeDoubleQuotes(collegeDetails.banner)}
                      className="size-full object-cover"
                      alt={removeDoubleQuotes(collegeDetails?.college_name) || "College"}
                    />
                  ) : undefined
                }
                controls
              />
            </div>
          )}

          {collegeDetails?.gallery && (Array.isArray(collegeDetails.gallery) ? collegeDetails.gallery.length > 0 : collegeDetails.gallery) && (
            <div className=" my-5">
              <ImageGallery data={collegeDetails.gallery} />
            </div>
          )}
        </>
      )}

      <div className="bg-gradient-to-r from-[var(--color1)] to-[var(--color2)] my-5 relative flex justify-between rounded-lg p-3">
        <div
          data-aos="fade-rigth"
          className="flex flex-col justify-center md:pl-3"
        >
          <p className="text-sm text-[#ffffffde] uppercase">Mbbs in india</p>
          <h4 className="font-bold  text-xl text-white ">
            Top Government University in India
          </h4>
          <p className="text-sm text-[#ffffffde]">Admission Open 2024-2025</p>

          <button
            data-aos="fade-up"
            data-aos-delay="100"
            className="shadow-md w-fit mt-5 bg-[var(--color2)] text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--color2)] flex gap-2 items-center rounded-full px-4 text-sm font-semibold border border-transparent hover:border-white py-2"
          >
            Apply Now <FaLongArrowAltRight />
          </button>
        </div>
        <div data-aos="fade-left">
          <img
            loading="lazy"
            src="/Others/apply-college.png"
            alt="apply college"
            className="-mb-3 pt-3"
          />
        </div>
      </div>

      <h3 data-aos="fade-right" className="text-lg my-3  font-bold px-2">
        {removeDoubleQuotes(collegeDetails?.college_name) || "College"} Review & Rating
      </h3>
      <div className="flex flex-col gap-3 md:flex-row md:gap-5">
        <div
          data-aos="fade-right"
          className="flex justify-center items-center shadow-md aspect-[16/9] h-[130px] rounded-lg bg-white"
        >
          <p className="flex items-center gap-2">
            <FaStar className="text-yellow-500 text-4xl" />
            <span className="text-5xl  font-bold">4.8/5</span>
          </p>
        </div>
        <div
          data-aos="fade-left"
          className="flex-1 text-right px-3 py-3 shadow-md  h-[130px] rounded-lg bg-white"
        >
          <div className="flex gap-3 items-center">
            <p className="flex items-center whitespace-nowrap gap-1">
              <FaStar className="text-yellow-500" />
              <span className="  font-bold">1-2</span>
            </p>
            <Progress value={33} className=" h-3" />
            <p className=" font-bold">854</p>
          </div>
          <div className="flex gap-3 items-center">
            <p className="flex items-center whitespace-nowrap gap-1">
              <FaStar className="text-yellow-500" />
              <span className="  font-bold">2-3</span>
            </p>
            <Progress value={43} className=" h-3" />
            <p className=" font-bold">1024</p>
          </div>
          <div className="flex gap-3 items-center">
            <p className="flex items-center whitespace-nowrap gap-1">
              <FaStar className="text-yellow-500" />
              <span className="  font-bold">3-4</span>
            </p>
            <Progress value={23} className=" h-3" />
            <p className=" font-bold">754</p>
          </div>
          <div className="flex gap-3 items-center">
            <p className="flex items-center whitespace-nowrap gap-1">
              <FaStar className="text-yellow-500" />
              <span className="  font-bold">4-5</span>
            </p>
            <Progress value={83} className=" h-3" />
            <p className=" font-bold">1854</p>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-5 mt-3">
        {collegeFeatures.map((feature, index) => (
          <CollegeFeaturesCard key={index} object={feature} />
        ))}
      </div>
      {tabActiveTab === "Review" && (
        <div className="my-5">
          <CommentForm />
        </div>
      )}

      <div className="py-3 px-2 mt-5 rounded-lg ">
        <h3 data-aos="fade-right" className="text-lg  mb-3 font-extrabold ">
          FAQ&apos;s About JEE Mains !
        </h3>
        <MajorAccordion object={faqData} />
        <p className="text-center  mt-4 text-sm font-semibold text-[var(--muted-color)]">
          Did you get your answer?
          <span className="text-[var(--active-color)] cursor-pointer hover:border-b-2 border-[var(--active-color)] ">
            Know More
          </span>
        </p>
      </div>
      <div className="flex flex-col gap-5 my-5">
        {(tabActiveTab !== "Review"
          ? collegeReviewCards.slice(0, 3)
          : collegeReviewCards
        ).map((review, index) => (
          <CollegeReviews key={index} object={review} />
        ))}
      </div>
    </>
  );
};

export default CollegeDetailsTabContent;
