"use client";
import CollegeFeaturesCard from "@/components/CollegeFeaturesCard";
import CollegeReviews from "@/components/CollegeReviews";
import RenderPagination from "@/components/CombinedDetails/RenderPagination";
import CourseCard from "@/components/CourseCard";
import FacalityCard from "@/components/FacalityCard";
import ImageGallery from "@/components/ImageGallery";
import ListMap from "@/components/ListMap";
import Chart from "@/components/MajorComponents/Chart";
import CommentForm from "@/components/MajorComponents/CommentForm";
import MajorAccordion from "@/components/MajorComponents/MajorAccordion";
import MajorTable from "@/components/MajorComponents/MajorTable";
import MajorTimeLine from "@/components/MajorComponents/MajorTimeLine";
import NewsCard from "@/components/NewsCard";
import PopularCollegeCard from "@/components/PopularCollegeCard";
import RecentPlacedCard from "@/components/RecentPlacedCard";
import { Progress } from "@/components/ui/progress";
import useAppStore from "@/Store/useAppStore";
import { ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { FaLongArrowAltRight, FaStar } from "react-icons/fa";
import { MdKeyboardArrowRight, MdOutlineFileDownload } from "react-icons/md";
import ReactPlayer from "react-player";
import PopularCoursesWithPagination from "./PopularCoursesWithPagination";
import FacilitiesCard from "./FacilitiesCard";
import { IoPrint } from "react-icons/io5";
import { removeDoubleQuotes } from "../helperFuncions";
import CourseListingCard from "@/components/CourseListingCard";

const CollegeDetailsTabContent = ({ collegeData }) => {
  const { tabActiveTab, setTabActiveTab } = useAppStore();
  const [viewAll, setViewAll] = useState(false);

  const { collegeDetails, collegeCourseDetails } = collegeData;

  console.log("collegeData352253253", collegeData);

  function generateUniversityDetails(universityData) {
    // Generate the column key dynamically based on the university name
    const highlightKey = `${removeDoubleQuotes(
      universityData.college_name.toLowerCase()
    )} highlights`;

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

    // Define the rows with particulars and dynamic values
    const rows = [
      {
        particulars: "Popular Name",
        [highlightKey]: cleanValue(universityData.popular_name),
      },
      {
        particulars: "Established Year",
        [highlightKey]: cleanValue(universityData.established_year),
      },
      {
        particulars: "Type of Institute",
        [highlightKey]: cleanValue(universityData.type_of_institute),
      },
      {
        particulars: "Popular Courses",
        [highlightKey]: cleanValue(universityData.popular_courses),
      },
      {
        particulars: "Average Placement Packages",
        [highlightKey]: cleanValue(universityData.avg_placement_package),
      },
      {
        particulars: "Average Placement Packages",
        [highlightKey]: cleanValue(universityData.highest_placement_package),
      },
      {
        particulars: "Campus Size",
        [highlightKey]: cleanValue(universityData.campus_size),
      },
      {
        particulars: "Approved By",
        [highlightKey]: cleanValue(universityData.approved_by),
      },
      {
        particulars: "Recognized By",
        [highlightKey]: cleanValue(universityData.recognized_by),
      },
      {
        particulars: "Fee Range",
        [highlightKey]: cleanValue(universityData.fee_range),
      },
      // {
      //   particulars: "Website",
      //   [highlightKey]: cleanValue(universityData.website),
      // },
      {
        particulars: "College Locality",
        [highlightKey]: cleanValue(universityData.college_locality),
      },
      {
        particulars: "For more info. Contact US",
        [highlightKey]: "+91-9117000077",
      },
      // { particulars: "WhatsApp Number", [highlightKey]: "N/A" }, // Placeholder for WhatsApp number
      {
        particulars: "NAAC Grade",
        [highlightKey]: cleanValue(universityData.naac_grade),
      },
      {
        particulars: "Affiliated With",
        [highlightKey]: cleanValue(universityData.affiliated_with),
      },
      // {
      //   particulars: "Display Rank",
      //   [highlightKey]: cleanValue(universityData.display_rank),
      // },
      {
        particulars: "Title",
        [highlightKey]: cleanValue(universityData.title),
      },
      // {
      //   particulars: "Hostel Facilities",
      //   [highlightKey]:
      //     "Separate hostels for boys and girls with modern amenities.",
      // },
      // {
      //   particulars: "Campus Facilities",
      //   [highlightKey]:
      //     "Modern infrastructure with libraries, labs, and sports facilities.",
      // },
      // {
      //   particulars: "Placement",
      //   [highlightKey]: "Top recruiters include Amazon, TCS, and BYJU’s.",
      // },
      // {
      //   particulars: "Scholarships",
      //   [highlightKey]:
      //     "Merit-based scholarships for exceptional academic achievements.",
      // },
    ];

    // Filter out rows with empty values in the highlight column
    const filteredRows = rows.filter((row) => row[highlightKey]);

    // Return the structured data with headings and rows
    return {
      heading: `${
        universityData.college_name
      } Highlights: ${new Date().getFullYear()}`,
      description: `A comprehensive overview of ${universityData.college_name}'s key features and highlights to assist prospective students in making informed decisions.`,
      columns: ["Particulars", `${universityData.college_name} Highlights`],
      rows: filteredRows,
    };
  }

  const universityDetails = generateUniversityDetails(collegeDetails);

  const nitPatnaDetails = {
    heading: "NIT Patna Highlight : 2024",
    description:
      "A comprehensive overview of NIT Patna's key features and highlights to assist prospective students in making informed decisions.",
    columns: ["Particulars", "NIT Patna Admission Highlight"],
    rows: [
      {
        particulars: "Courses Offered",
        "nit patna admission highlight": "B.Tech, M.Tech, MBA, Ph.D.",
      },
      {
        particulars: "Campus Facilities",
        "nit patna admission highlight": "Library, Hostel, Gym, Wi-Fi.",
      },
      {
        particulars: "Admission Process",
        "nit patna admission highlight": "JEE, GATE, CAT-based admissions.",
      },
      {
        particulars: "Scholarships",
        "nit patna admission highlight":
          "Merit, Need, Government scholarships.",
      },
      {
        particulars: "Placement",
        "nit patna admission highlight": "Highest: 43 LPA, Avg: 8.2.",
      },
      {
        particulars: "Faculty",
        "nit patna admission highlight": "Experienced Ph.D. professors.",
      },
      {
        particulars: "Hostel & Campus Life",
        "nit patna admission highlight": "Secure hostels, vibrant campus.",
      },
      {
        particulars: "Research & Development",
        "nit patna admission highlight": "Advanced labs, funded projects.",
      },
      {
        particulars: "Cutoff",
        "nit patna admission highlight": "High ranks for CSE, ECE.",
      },
      {
        particulars: "Accreditation",
        "nit patna admission highlight": "NAAC A, AICTE approved.",
      },
      {
        particulars: "Location & Accessibility",
        "nit patna admission highlight": "Central Patna, well-connected.",
      },
    ],
  };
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

  const nitPatnaFAQs = [
    {
      title: "What are the courses offered at NIT Patna?",
      description:
        "NIT Patna offers undergraduate, postgraduate, and doctoral programs in engineering, architecture, and sciences. Popular courses include B.Tech, M.Tech, B.Arch, and Ph.D.",
    },
    {
      title: "What is the admission process for NIT Patna?",
      description:
        "Admissions to undergraduate programs are through JEE Main, while GATE is required for M.Tech admissions. B.Arch admissions are based on NATA or JEE Main Paper 2 scores.",
    },
    {
      title: "Does NIT Patna provide hostel facilities?",
      description:
        "Yes, NIT Patna provides separate hostel facilities for boys and girls with amenities like Wi-Fi, mess, and recreational areas.",
    },
    {
      title: "What are the placement statistics of NIT Patna?",
      description:
        "NIT Patna has a strong placement record, with top recruiters visiting the campus. The average placement percentage is over 90%, with students securing roles in renowned companies.",
    },
    {
      title: "What is the fee structure for B.Tech at NIT Patna?",
      description:
        "The approximate fee for the B.Tech program is around ₹1.5 lakh per year, excluding hostel and other charges. Fee waivers and scholarships are available for eligible students.",
    },
    {
      title: "How is the campus life at NIT Patna?",
      description:
        "Campus life at NIT Patna is vibrant, with various student clubs, cultural events, and technical fests that provide opportunities for skill development and networking.",
    },
    {
      title: "Are scholarships available at NIT Patna?",
      description:
        "Yes, NIT Patna offers scholarships and financial assistance to meritorious and economically weaker students. Scholarships are provided based on academic performance and category.",
    },
    {
      title: "What is the cutoff for NIT Patna admissions?",
      description:
        "The cutoff varies each year based on the course and category. For B.Tech, the cutoff is determined by JEE Main ranks and differs across disciplines.",
    },
    {
      title: "Does NIT Patna have industry collaborations?",
      description:
        "Yes, NIT Patna has collaborations with various industries and organizations, providing students with internship opportunities and exposure to real-world challenges.",
    },
    {
      title: "What is the alumni network of NIT Patna like?",
      description:
        "NIT Patna boasts a strong alumni network with graduates excelling in diverse fields worldwide. Alumni often participate in events and mentor current students.",
    },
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

  const placementHighlight = {
    heading: "NIT Patna Placement Highlights : 2025",
    description:
      "An overview of placement statistics for NIT Patna, including key highlights of the 2025 placement season.",
    columns: ["Particulars", "Placement Statics (2025)"],
    rows: [
      {
        particulars: "Highest Package",
        "placement statics (2025)": "₹50 LPA",
      },
      {
        particulars: "Average Package",
        "placement statics (2025)": "₹8.2 LPA",
      },
      {
        particulars: "Top Recruiters",
        "placement statics (2025)": "Google, Amazon, Microsoft, TCS",
      },
      {
        particulars: "Placement Percentage",
        "placement statics (2025)": "90%",
      },
      {
        particulars: "Number of Offers",
        "placement statics (2025)": "800+",
      },
      {
        particulars: "Top Branch",
        "placement statics (2025)": "CSE (Highest Average Package)",
      },
      {
        particulars: "Internship Opportunities",
        "placement statics (2025)": "Pre-placement offers via internships",
      },
    ],
  };
  const branchWisePackage = {
    heading: "NIT Patna Branch-wise Placement Packages : 2025",
    description:
      "A detailed overview of the highest and average placement packages offered for each branch at NIT Patna during the 2025 placement season.",
    columns: ["Branch", "Highest Package", "Average Package"],
    rows: [
      {
        branch: "Computer Science and Engineering (CSE)",
        "highest package": "₹50 LPA",
        "average package": "₹15 LPA",
      },
      {
        branch: "Electronics and Communication Engineering (ECE)",
        "highest package": "₹30 LPA",
        "average package": "₹10 LPA",
      },
      {
        branch: "Electrical Engineering (EE)",
        "highest package": "₹25 LPA",
        "average package": "₹8 LPA",
      },
      {
        branch: "Mechanical Engineering (ME)",
        "highest package": "₹20 LPA",
        "average package": "₹7 LPA",
      },
      {
        branch: "Civil Engineering (CE)",
        "highest package": "₹18 LPA",
        "average package": "₹6 LPA",
      },
      {
        branch: "Architecture",
        "highest package": "₹15 LPA",
        "average package": "₹5.5 LPA",
      },
    ],
  };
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
  const facultyData = [
    {
      name: "Dr. Jane Doe",
      designation: "Associate Professor",
      department: "Computer Science and Engineering",
      expertise: ["AI", "Machine Learning", "Data Mining"],
    },
    {
      name: "Dr. John Smith",
      designation: "Professor",
      department: "Electrical Engineering",
      expertise: ["Power Systems", "Renewable Energy", "Smart Grids"],
    },
    {
      name: "Dr. Emily Brown",
      designation: "Assistant Professor",
      department: "Mechanical Engineering",
      expertise: ["Robotics", "Automation", "Control Systems"],
    },
  ];
  const nitPatnaScholarships = {
    heading: "NIT Patna Scholarships : 2025",
    description:
      "An overview of the scholarships available at NIT Patna for the academic year 2025, detailing eligibility and amount.",
    columns: ["Scholarship Type", "Eligibility", "Amount"],
    rows: [
      {
        "scholarship type": "Merit-based Scholarship",
        eligibility: "Top performers in entrance exams and academics",
        amount: "₹50,000 to ₹1,00,000 per annum",
      },
      {
        "scholarship type": "Need-based Financial Aid",
        eligibility: "Students from economically weaker sections",
        amount: "Up to ₹1,00,000 per annum",
      },
      {
        "scholarship type": "Government Scholarships",
        eligibility:
          "Students eligible under government schemes (e.g., SC/ST/OBC)",
        amount: "Varies as per government norms",
      },
      {
        "scholarship type": "Sports Scholarship",
        eligibility: "Students with outstanding achievements in sports",
        amount: "Up to ₹50,000 per annum",
      },
      {
        "scholarship type": "Differently-abled Scholarship",
        eligibility: "Students with disabilities (as per government norms)",
        amount: "Varies, typically ₹25,000 to ₹50,000 per annum",
      },
      {
        "scholarship type": "Alumni Scholarship",
        eligibility: "Top students nominated by alumni association",
        amount: "₹30,000 per annum",
      },
    ],
  };
  const nitPatnaNews = [
    {
      title: "NIT Patna Annual TechFest 2025: Innovations Unleashed",
      date: "2024-03-15",
      imgUrl: "images/techfest_2025.jpg",
      description:
        "Join us for the Annual TechFest 2025, showcasing cutting-edge tech innovations and student projects.",
    },
    {
      title: "NIT Patna Hosts National Conference on AI",
      date: "2024-01-20",
      imgUrl: "images/ai_conference_2025.jpg",
      description:
        "A national conference on Artificial Intelligence, bringing together experts, researchers, and students.",
    },
    {
      title: "NIT Patna Cultural Fest 2024: A Grand Celebration",
      date: "2024-12-13",
      imgUrl: "images/cultural_fest_2024.jpg",
      description:
        "A grand event celebrating culture, music, and art, with performances from top artists.",
    },
    {
      title: "NIT Patna Alumni Meet 2024: Connecting the Past and Future",
      date: "2024-11-25",
      imgUrl: "images/alumni_meet_2024.jpg",
      description:
        "Alumni meet to reconnect, share experiences, and inspire current students for future endeavors.",
    },
    {
      title: "NIT Patna Research Symposium 2025: Future of Engineering",
      date: "2025-01-10",
      imgUrl: "images/research_symposium_2025.jpg",
      description:
        "A symposium focused on the latest advancements in engineering research and innovation.",
    },
  ];

  const collegeFacilities = [
    "Library",
    "Hostel Accommodation",
    "Sports Complex",
    "Cafeteria",
    "Auditorium",
  ];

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
                  About {removeDoubleQuotes(collegeData.college_name)}
                </h3>
                <div className=" mt-1   overflow-hidden">
                  <div
                    className={`prose prose-p:text-sm text-sm mb-2 ${
                      !viewAll && "line-clamp-6"
                    } max-w-none `}
                    dangerouslySetInnerHTML={{
                      __html: removeDoubleQuotes(
                        collegeDetails.about_college
                      ).replace(/\n/g, "</br>"),
                    }}
                  />

                  <div
                    className={`absolute  bottom-0 w-full  ${
                      !viewAll &&
                      "bg-gradient-to-t from-white  to-transparent  h-[80%] left-0"
                    }`}
                  >
                    <button
                      onClick={() => setViewAll(!viewAll)}
                      className={` flex justify-center items-center gap-[1px] absolute bottom-[2px] ${
                        viewAll ? "right-2 bottom-2" : "left-[calc(50%-27px)]"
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
              <div className="py-3 px-2 my-5 rounded-lg bg-white">
                <MajorTable tableData={universityDetails} />
              </div>

              <div className="py-3 px-2 my-5 rounded-md">
                <h3 data-aos="fade-right" className="text-lg  font-bold">
                  <span className=" text-[var(--active-color)] ">Facility</span>{" "}
                  of College
                </h3>

                <FacilitiesCard object={collegeFacilities} />
              </div>

              <div className="h-[200px] rounded-md overflow-hidden my-5 w-full">
                <img
                  loading="lazy"
                  src="/Ad_img/college-details-info.png"
                  alt="ads"
                  className="h-full w-full grayscale-[.5] object-cover"
                />
              </div>
              {collegeCourseDetails.slice(0, 3).map((course, index) => (
                <CourseListingCard key={index} object={course} />
              ))}
              <div className="flex justify-center items-center">
                <button
                  onClick={() => setTabActiveTab("Course & Fee")}
                  className="py-2 px-3 text-sm border hover:border-[var(--active-color)] text-[var(--active-color)] bg-white hover:text-white hover:bg-[var(--active-color)] shadow-lg  hover:shadow-[var(--active-color)] font-semibold rounded-lg transition-all duration-200 ease-in-out capitalize"
                >
                  View All Courses
                </button>
              </div>
            </>
          )}
          {tabActiveTab === "Course & Fee" && (
            <>
              <h3
                data-aos="fade-right"
                className="text-lg  font-bold mt-5 mb-3"
              >
                {collegeDetails.college_name}{" "}
                <span className=" text-[var(--active-color)] ">Popular</span>{" "}
                Courses
              </h3>
              <p className="text-sm text-[var(--muted-color)] ">
                {removeDoubleQuotes(collegeDetails.short_description)}
              </p>
              <PopularCoursesWithPagination object={collegeCourseDetails} />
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

          <div
            data-aos="fade-up"
            className="bg-[var(--ask-question-bg-color)] my-5 relative flex justify-between rounded-lg p-3"
          >
            <div>
              <h4 data-aos="fade-up" className="font-bold  text-lg">
                Are you confused into selecting College or Courses ?
              </h4>
              <ul data-aos="fade-up" className="list-disc pl-6 mt-2 text-sm">
                <ListMap object={dummyArray} />
              </ul>
              <button
                data-aos="fade-up"
                className="shadow-md mt-3 bg-[var(--active-color)] text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] flex gap-2 items-center rounded-full px-4 text-sm font-semibold border py-2"
              >
                Get Free Counselling
              </button>
            </div>

            <div className=" hidden md:block">
              <img loading="lazy" src="/Others/confused.png" alt="" />
            </div>
            <img
              loading="lazy"
              src="/Others/confused-b.png"
              alt=""
              className=" absolute bottom-0 right-2"
            />
          </div>

          {/* <div
            // className={`prose prose-p:text-sm text-sm mb-2 ${
            //   !viewAll && "line-clamp-6"
            // } max-w-none `}
            className="bg-white p-1"
            dangerouslySetInnerHTML={{
              __html: removeDoubleQuotes(collegeDetails.facility).replace(
                /\n/g,
                "</br>"
              ),
            }}
          /> */}
          {tabActiveTab === "Info" && (
            <>
              {removeDoubleQuotes(collegeDetails.eligibility) && (
                <div className="mb-5 rounded-md bg-white p-2">
                  <h3 data-aos="fade-right" className="text-lg  font-bold ">
                    <span className=" text-[var(--active-color)] ">
                      Eligibility
                    </span>{" "}
                    Criteria
                  </h3>
                  <div
                    dangerouslySetInnerHTML={{
                      __html: removeDoubleQuotes(
                        collegeDetails.eligibility
                      ).replace(/\n/g, "</br>"),
                    }}
                  />
                </div>
              )}
              {removeDoubleQuotes(collegeDetails.document_required) && (
                <div className="mb-5 rounded-md bg-white p-2">
                  <h3 data-aos="fade-right" className="text-lg  font-bold ">
                    <span className=" text-[var(--active-color)] ">
                      Documents
                    </span>{" "}
                    Required For Admission
                  </h3>

                  <div
                    dangerouslySetInnerHTML={{
                      __html: removeDoubleQuotes(
                        collegeDetails.document_required
                      ).replace(/\n/g, "</br>"),
                    }}
                  />
                </div>
              )}
              {removeDoubleQuotes(collegeDetails.facility) && (
                <div className="mb-5 rounded-md bg-white p-2">
                  <h3 data-aos="fade-right" className="text-lg  font-bold ">
                    Hostel & Mess{" "}
                    <span className=" text-[var(--active-color)] ">
                      Facilities
                    </span>{" "}
                    For Students
                  </h3>
                  <div
                    dangerouslySetInnerHTML={{
                      __html: removeDoubleQuotes(
                        collegeDetails.facility
                      ).replace(/\n/g, "</br>"),
                    }}
                  />
                </div>
              )}
              <div className="mb-5 rounded-md bg-white p-2">
                <h3 data-aos="fade-right" className="text-lg  font-bold">
                  <span className=" text-[var(--active-color)] ">
                    Admission
                  </span>{" "}
                  Process
                </h3>
                {removeDoubleQuotes(collegeDetails.admission_process) && (
                  <div
                    dangerouslySetInnerHTML={{
                      __html: removeDoubleQuotes(
                        collegeDetails.admission_process
                      ).replace(/\n/g, "</br>"),
                    }}
                  />
                )}
                <MajorTimeLine object={admissionProcess} />
              </div>
              {/* <div className="mb-5 bg-white px-2 py-3 rounded-lg ">
                <h3 data-aos="fade-right" className="text-lg  font-bold ">
                  College/University{" "}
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

              {removeDoubleQuotes(collegeDetails.why_study_this_college) && (
                <div className="mb-5 bg-white px-2 py-3 rounded-lg ">
                  <h3 data-aos="fade-right" className="text-lg  font-bold ">
                    Why Study in{" "}
                    {removeDoubleQuotes(collegeDetails.college_name)} ?
                  </h3>
                  <div
                    dangerouslySetInnerHTML={{
                      __html: removeDoubleQuotes(
                        collegeDetails.why_study_this_college
                      ).replace(/\n/g, "</br>"),
                    }}
                  />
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
          {removeDoubleQuotes(collegeDetails.eligibility) && (
            <div className="mb-5 rounded-md bg-white p-2">
              <h3 data-aos="fade-right" className="text-lg  font-bold ">
                <span className=" text-[var(--active-color)] ">
                  Eligibility
                </span>{" "}
                Criteria
              </h3>
              <div
                dangerouslySetInnerHTML={{
                  __html: removeDoubleQuotes(
                    collegeDetails.eligibility
                  ).replace(/\n/g, "</br>"),
                }}
              />
            </div>
          )}
          {removeDoubleQuotes(collegeDetails.document_required) && (
            <div className="mb-5 rounded-md bg-white p-2">
              <h3 data-aos="fade-right" className="text-lg  font-bold ">
                <span className=" text-[var(--active-color)] ">Documents</span>{" "}
                Required For Admission
              </h3>

              <div
                dangerouslySetInnerHTML={{
                  __html: removeDoubleQuotes(
                    collegeDetails.document_required
                  ).replace(/\n/g, "</br>"),
                }}
              />
            </div>
          )}
          <div className="rounded-md bg-white p-2">
            <h3 data-aos="fade-right" className="text-lg  font-bold mt-3">
              <span className=" text-[var(--active-color)] ">Admission</span>{" "}
              Process
            </h3>
            {removeDoubleQuotes(collegeDetails.admission_process) && (
              <div
                dangerouslySetInnerHTML={{
                  __html: removeDoubleQuotes(
                    collegeDetails.admission_process
                  ).replace(/\n/g, "</br>"),
                }}
              />
            )}
            <MajorTimeLine object={admissionProcess} />
          </div>
          <div className="py-3 px-2 my-5 rounded-lg bg-white">
            <MajorTable tableData={universityDetails} />
          </div>
          <div className="py-3 px-2 my-5 rounded-lg bg-white">
            <MajorTable tableData={eligibleByCourse} />
          </div>
          <div className="py-3 px-2 my-5 rounded-lg bg-white">
            <MajorTable tableData={seatIntakeByCourse} />
          </div>
          <div className="py-3 px-2 my-5 rounded-lg bg-white">
            <h1 className="text-lg md:text-xl mb-3  font-bold">
              How can I prepare for admission to NIT Patna
            </h1>
            <p
              data-aos="fade-up"
              className="text-sm text-[var(--muted-color)] mb-3"
            >
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Natus
              maxime magnam vero! Quaerat fugit laborum commodi nemo harum,
              recusandae nisi? Molestias praesentium quam quisquam ex tempore
              dolorum saepe fugit modi repellat reprehenderit facilis assumenda,
              deserunt perspiciatis consequatur iusto laudantium officia nisi.
              Pariatur aliquid officiis, voluptatum atque deserunt ea ducimus
              ut!
            </p>
            <ul className=" mt-3 list-disc pl-6 text-sm text-[var(--muted-color)]">
              <ListMap object={dummyArray} />
            </ul>
          </div>
        </>
      )}
      {tabActiveTab === "Placement" && (
        <>
          <div className="py-3 px-2 my-5 rounded-lg bg-white">
            <MajorTable tableData={universityDetails} />
          </div>
          <div className="py-3 px-2 my-5 rounded-lg custom-table bg-white">
            <div
              className=" prose-p:text-lg prose-p:font-semibold prose-table:mt-3"
              dangerouslySetInnerHTML={{
                __html: removeDoubleQuotes(collegeDetails.placement).replace(
                  /\n/g,
                  "</br>"
                ),
              }}
            />
          </div>
          <div className="py-3 px-2 my-5 rounded-lg bg-white">
            <div className="custom-table">
              <div
                dangerouslySetInnerHTML={{
                  __html: removeDoubleQuotes(collegeDetails.placements).replace(
                    /\n/g,
                    "</br>"
                  ),
                }}
              />
            </div>
          </div>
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
      {tabActiveTab === "Faculty" &&
        removeDoubleQuotes(collegeDetails.faculty_details) && (
          <div>
            <h1 data-aos="fade-right" className="text-xl font-bold  mb-2 ">
              {removeDoubleQuotes(collegeDetails.college_name)} Faculties
            </h1>
            {/* <div className="grid grid-cols-1 md:grid-cols-3 w-full mb-3 gap-6">
            {facultyData.map((faculty, index) => (
              <FacalityCard key={index} {...faculty} />
            ))}
          </div> */}
            <div className="custom-table bg-white py-3 px-2 rounded-md">
              <div
                className=" prose-p:text-sm "
                dangerouslySetInnerHTML={{
                  __html: removeDoubleQuotes(
                    collegeDetails.faculty_details
                  ).replace(/\n/g, "</br>"),
                }}
              />
            </div>
          </div>
        )}
      {tabActiveTab === "Hostel & Campus" &&
        removeDoubleQuotes(collegeDetails.hotel_details) && (
          <div className="custom-table bg-white py-3 px-2 rounded-md mb-5">
            <div
              className=" prose-p:text-sm"
              dangerouslySetInnerHTML={{
                __html: removeDoubleQuotes(
                  collegeDetails.hotel_details
                ).replace(/\n/g, "</br>"),
              }}
            />
          </div>
        )}
      {tabActiveTab === "Scholarship" && (
        <div className="py-3 px-2 mb-5 rounded-lg bg-white">
          <div
            className="custom-table prose-p:text-sm"
            dangerouslySetInnerHTML={{
              __html: removeDoubleQuotes(collegeDetails.scholarship).replace(
                /\n/g,
                "</br>"
              ),
            }}
          />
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

      {tabActiveTab !== "Review" && (
        <>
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
                <img
                  src={removeDoubleQuotes(collegeDetails.banner)}
                  className="size-full object-cover"
                  alt={removeDoubleQuotes(collegeDetails.college_name)}
                />
              }
              controls
            />
          </div>

          <div className=" my-5">
            <ImageGallery data={collegeDetails.gallery} />
          </div>
        </>
      )}

      {tabActiveTab === "Placement" && <RecentPlacedCard />}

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
            alt=""
            className="-mb-3 pt-3"
          />
        </div>
      </div>

      <h3 data-aos="fade-right" className="text-lg my-3  font-bold px-2">
        {removeDoubleQuotes(collegeDetails.college_name)} Review & Rating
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
        <MajorAccordion object={nitPatnaFAQs} />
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
