"use client";

import { IoIosArrowDown, IoIosCloseCircleOutline } from "react-icons/io";
import { LuMenu } from "react-icons/lu";
import { MdClose } from "react-icons/md";
import { IoSearchSharp } from "react-icons/io5";
import "@/app/CustomCss/dropdown.css";
import MegaDropDown from "@/components/MajorComponents/MegaDropDown";
import { useEffect, useRef, useState } from "react";
import NormalDropDown from "@/components/MajorComponents/NormalDropDown";
import useAppStore from "@/Store/useAppStore";
import Link from "next/link";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import ShareDiv from "@/components/MajorComponents/ShareDiv";
import { FaArrowLeftLong } from "react-icons/fa6";

const Navbar = () => {
  const colleges = [
    {
      name: "Engineering Colleges",
      subCategory: [
        {
          name: "IITs",
          details: [
            "admission Process",
            "courses Offered",
            "campus Facilities",
            "placement Statistics",
            "ranking",
          ],
        },
        {
          name: "NITs",
          details: [
            "admission Process",
            "courses Offered",
            "campus Facilities",
            "placement Statistics",
            "ranking",
          ],
        },
        {
          name: "BITS Pilani",
          details: [
            "admission Process",
            "courses Offered",
            "campus Facilities",
            "placement Statistics",
            "ranking",
          ],
        },
        {
          name: "VIT Vellore",
          details: [
            "admission Process",
            "courses Offered",
            "campus Facilities",
            "placement Statistics",
            "ranking",
          ],
        },
        {
          name: "SRM University",
          details: [
            "admission Process",
            "courses Offered",
            "campus Facilities",
            "placement Statistics",
            "ranking",
          ],
        },
        {
          name: "Manipal Institute of Technology",
          details: [
            "admission Process",
            "courses Offered",
            "campus Facilities",
            "placement Statistics",
            "ranking",
          ],
        },
        {
          name: "IIIT Hyderabad",
          details: [
            "admission Process",
            "courses Offered",
            "campus Facilities",
            "placement Statistics",
            "ranking",
          ],
        },
      ],
    },
    {
      name: "Medical Colleges",
      subCategory: [
        {
          name: "AIIMS",
          details: [
            "admission Process",
            "courses Offered",
            "campus Facilities",
            "placement Statistics",
            "ranking",
          ],
        },
        {
          name: "CMC Vellore",
          details: [
            "admission Process",
            "courses Offered",
            "campus Facilities",
            "placement Statistics",
            "ranking",
          ],
        },
        {
          name: "JIPMER",
          details: [
            "admission Process",
            "courses Offered",
            "campus Facilities",
            "placement Statistics",
            "ranking",
          ],
        },
        {
          name: "AFMC Pune",
          details: [
            "admission Process",
            "courses Offered",
            "campus Facilities",
            "placement Statistics",
            "ranking",
          ],
        },
      ],
    },
    {
      name: "Management Colleges",
      subCategory: [
        {
          name: "IIM Ahmedabad",
          details: [
            "admission Process",
            "courses Offered",
            "campus Facilities",
            "placement Statistics",
            "ranking",
          ],
        },
        {
          name: "IIM Bangalore",
          details: [
            "admission Process",
            "courses Offered",
            "campus Facilities",
            "placement Statistics",
            "ranking",
          ],
        },
        {
          name: "ISB Hyderabad",
          details: [
            "admission Process",
            "courses Offered",
            "campus Facilities",
            "placement Statistics",
            "ranking",
          ],
        },
        {
          name: "XLRI Jamshedpur",
          details: [
            "admission Process",
            "courses Offered",
            "campus Facilities",
            "placement Statistics",
            "ranking",
          ],
        },
        {
          name: "SP Jain Institute of Management",
          details: [
            "admission Process",
            "courses Offered",
            "campus Facilities",
            "placement Statistics",
            "ranking",
          ],
        },
      ],
    },
    {
      name: "Law Colleges",
      subCategory: [
        {
          name: "National Law School of India University",
          details: [
            "admission Process",
            "courses Offered",
            "campus Facilities",
            "placement Statistics",
            "ranking",
          ],
        },
        {
          name: "NALSAR University of Law",
          details: [
            "admission Process",
            "courses Offered",
            "campus Facilities",
            "placement Statistics",
            "ranking",
          ],
        },
        {
          name: "National Law University, Delhi",
          details: [
            "admission Process",
            "courses Offered",
            "campus Facilities",
            "placement Statistics",
            "ranking",
          ],
        },
      ],
    },
    {
      name: "International Colleges",
      subCategory: [
        {
          name: "Harvard University",
          details: [
            "admission Process",
            "courses Offered",
            "campus Facilities",
            "placement Statistics",
            "ranking",
          ],
        },
        {
          name: "Stanford University",
          details: [
            "admission Process",
            "courses Offered",
            "campus Facilities",
            "placement Statistics",
            "ranking",
          ],
        },
        {
          name: "MIT",
          details: [
            "admission Process",
            "courses Offered",
            "campus Facilities",
            "placement Statistics",
            "ranking",
          ],
        },
        {
          name: "University of Oxford",
          details: [
            "admission Process",
            "courses Offered",
            "campus Facilities",
            "placement Statistics",
            "ranking",
          ],
        },
        {
          name: "University of Cambridge",
          details: [
            "admission Process",
            "courses Offered",
            "campus Facilities",
            "placement Statistics",
            "ranking",
          ],
        },
      ],
    },
    {
      name: "Fashion and Design Colleges",
      subCategory: [
        {
          name: "NIFT Delhi",
          details: [
            "admission Process",
            "courses Offered",
            "campus Facilities",
            "placement Statistics",
            "ranking",
          ],
        },
        {
          name: "NID Ahmedabad",
          details: [
            "admission Process",
            "courses Offered",
            "campus Facilities",
            "placement Statistics",
            "ranking",
          ],
        },
        {
          name: "Pearl Academy",
          details: [
            "admission Process",
            "courses Offered",
            "campus Facilities",
            "placement Statistics",
            "ranking",
          ],
        },
      ],
    },
    {
      name: "Science Colleges",
      subCategory: [
        {
          name: "IISc Bangalore",
          details: [
            "admission Process",
            "courses Offered",
            "campus Facilities",
            "placement Statistics",
            "ranking",
          ],
        },
        {
          name: "TIFR Mumbai",
          details: [
            "admission Process",
            "courses Offered",
            "campus Facilities",
            "placement Statistics",
            "ranking",
          ],
        },
        {
          name: "IISER Pune",
          details: [
            "admission Process",
            "courses Offered",
            "campus Facilities",
            "placement Statistics",
            "ranking",
          ],
        },
      ],
    },
  ];

  function filterExamsByCategory(categoryName) {
    let filtered = [];
    if (categoryName !== "") {
      let arrayF = colleges.filter(
        (exam) => exam.name.toLowerCase() === categoryName.toLowerCase()
      );
      filtered = arrayF[0].subCategory;
    }
    return filtered;
  }

  const [isDetailsActive, setIsDetailsActive] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(colleges[0].name);
  const [filterCourse, setFilterCourse] = useState(
    filterExamsByCategory(selectedCourse)
  );

  function handleSetValue(value) {
    setSelectedCourse(value);
    setIsDetailsActive(true);
  }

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

  const badge = [
    {
      name: "Study Material",
      value: 15,
    },
    {
      name: "Study Material",
      value: 20,
    },
    {
      name: "Study Material",
      value: 30,
    },
  ];

  const exams = [
    {
      name: "Engineering",
      subCategory: [
        {
          name: "JEE Main",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "JEE Advanced",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "GATE",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "BITSAT",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "VITEEE",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "SRMJEEE",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "AMUEEE",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
      ],
    },
    {
      name: "Medical",
      subCategory: [
        {
          name: "NEET",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "AIIMS",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "JIPMER",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "PGIMER",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "DNB CET",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
      ],
    },
    {
      name: "Management",
      subCategory: [
        {
          name: "CAT",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "MAT",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "GMAT",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "XAT",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "IIFT",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "NMAT",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "SNAP",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
      ],
    },
    {
      name: "Government Jobs",
      subCategory: [
        {
          name: "UPSC CSE",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "SSC CGL",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "IBPS PO",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "RRB NTPC",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "NDA",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "CDS",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "CAPF",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "State PSCs",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
      ],
    },
    {
      name: "Law",
      subCategory: [
        {
          name: "CLAT",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "AILET",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "LSAT India",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "DU LLB Entrance",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
      ],
    },
    {
      name: "International",
      subCategory: [
        {
          name: "IELTS",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "TOEFL",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "GRE",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "SAT",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "ACT",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "PTE",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
      ],
    },
    {
      name: "Defense",
      subCategory: [
        {
          name: "NDA",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "CDS",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "AFCAT",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "INET",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
      ],
    },
    {
      name: "Teaching",
      subCategory: [
        {
          name: "CTET",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "TET",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "UGC NET",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
      ],
    },
    {
      name: "Finance and Accounting",
      subCategory: [
        {
          name: "CFA",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "CA",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "CS",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "CMA",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
      ],
    },
    {
      name: "Fashion and Design",
      subCategory: [
        {
          name: "NIFT",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "NID",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "FDDI",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
      ],
    },
    {
      name: "Hospitality",
      subCategory: [
        {
          name: "NCHM JEE",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "IHM JEE",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
      ],
    },
    {
      name: "Arts and Design",
      subCategory: [
        {
          name: "UCEED",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "NATA",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
      ],
    },
    {
      name: "Science",
      subCategory: [
        {
          name: "CSIR NET",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
        {
          name: "GATE Life Sciences",
          details: [
            "eligibility",
            "syllabus",
            "examPattern",
            "previousQuestionPapers",
            "howToPrepare",
          ],
        },
      ],
    },
  ];

  const courses = [
    {
      name: "Technology",
      subCategory: [
        {
          name: "Web Development",
          details: [
            "introduction",
            "front-end technologies",
            "back-end technologies",
            "frameworks and libraries",
            "project building",
          ],
        },
        {
          name: "Data Science",
          details: [
            "introduction",
            "statistics and mathematics",
            "data wrangling",
            "machine learning",
            "deep learning",
            "project building",
          ],
        },
        {
          name: "Cybersecurity",
          details: [
            "introduction",
            "network security",
            "ethical hacking",
            "threat analysis",
            "incident response",
            "project building",
          ],
        },
        {
          name: "Artificial Intelligence",
          details: [
            "introduction",
            "machine learning basics",
            "natural language processing",
            "computer vision",
            "AI deployment",
            "project building",
          ],
        },
        {
          name: "B.Tech",
          details: [
            "introduction",
            "specializations",
            "engineering mathematics",
            "core subjects",
            "project development",
            "internship opportunities",
          ],
        },
        {
          name: "M.Tech",
          details: [
            "introduction",
            "advanced specializations",
            "research methodology",
            "thesis development",
            "industrial training",
          ],
        },
      ],
    },
    {
      name: "Business",
      subCategory: [
        {
          name: "Digital Marketing",
          details: [
            "introduction",
            "SEO",
            "social media marketing",
            "content marketing",
            "email marketing",
            "project building",
          ],
        },
        {
          name: "Project Management",
          details: [
            "introduction",
            "project planning",
            "agile methodologies",
            "team collaboration",
            "project execution",
            "certifications",
          ],
        },
        {
          name: "BBA",
          details: [
            "introduction",
            "business fundamentals",
            "marketing principles",
            "financial management",
            "case studies",
            "internship opportunities",
          ],
        },
        {
          name: "MBA",
          details: [
            "introduction",
            "specializations",
            "business analytics",
            "strategic management",
            "project work",
            "internship opportunities",
          ],
        },
        {
          name: "Entrepreneurship",
          details: [
            "introduction",
            "business planning",
            "fundraising",
            "marketing strategies",
            "scaling a business",
            "case studies",
          ],
        },
      ],
    },
    {
      name: "Health & Medicine",
      subCategory: [
        {
          name: "B.Pharm",
          details: [
            "introduction",
            "pharmacology",
            "pharmaceutical chemistry",
            "drug formulation",
            "industrial training",
          ],
        },
        {
          name: "M.Pharm",
          details: [
            "introduction",
            "advanced pharmacology",
            "research methodology",
            "drug design and discovery",
            "thesis development",
          ],
        },
        {
          name: "Nursing",
          details: [
            "introduction",
            "clinical training",
            "healthcare fundamentals",
            "patient care",
            "certifications",
          ],
        },
      ],
    },
    {
      name: "Creative Arts",
      subCategory: [
        {
          name: "Graphic Design",
          details: [
            "introduction",
            "design principles",
            "Adobe Suite tools",
            "typography",
            "brand identity creation",
            "portfolio building",
          ],
        },
        {
          name: "Photography",
          details: [
            "introduction",
            "camera basics",
            "composition and lighting",
            "photo editing",
            "storytelling through photography",
            "project building",
          ],
        },
        {
          name: "Fashion Designing",
          details: [
            "introduction",
            "design and patterns",
            "textile technology",
            "portfolio development",
            "case studies",
          ],
        },
        {
          name: "Fine Arts",
          details: [
            "introduction",
            "drawing and painting",
            "sculpture",
            "art history",
            "portfolio building",
          ],
        },
      ],
    },
    {
      name: "Education",
      subCategory: [
        {
          name: "B.Ed",
          details: [
            "introduction",
            "teaching methodology",
            "classroom management",
            "educational psychology",
            "practical training",
          ],
        },
        {
          name: "M.Ed",
          details: [
            "introduction",
            "advanced teaching methods",
            "curriculum development",
            "research methodology",
            "thesis development",
          ],
        },
      ],
    },
    {
      name: "Computer Applications",
      subCategory: [
        {
          name: "BCA",
          details: [
            "introduction",
            "programming languages",
            "database management",
            "web technologies",
            "final project",
          ],
        },
        {
          name: "MCA",
          details: [
            "introduction",
            "advanced programming",
            "software engineering",
            "machine learning",
            "thesis development",
          ],
        },
      ],
    },
    {
      name: "Science",
      subCategory: [
        {
          name: "B.Sc",
          details: [
            "introduction",
            "core science subjects",
            "lab training",
            "project work",
            "internship opportunities",
          ],
        },
        {
          name: "M.Sc",
          details: [
            "introduction",
            "advanced specializations",
            "research methodology",
            "thesis development",
          ],
        },
      ],
    },
    {
      name: "Law",
      subCategory: [
        {
          name: "LLB",
          details: [
            "introduction",
            "legal principles",
            "constitutional law",
            "case studies",
            "internship opportunities",
          ],
        },
        {
          name: "LLM",
          details: [
            "introduction",
            "advanced legal studies",
            "international law",
            "research methodology",
            "thesis development",
          ],
        },
      ],
    },
  ];

  const moreMenuItems = [
    "About Us",
    "Contact Us",
    "Join Us",
    "Boards",
    "Visual Stories",
    "Scholarships",
    "Job Ready Courses",
    "Fill Form",
    "Write Review",
  ];

  const { toggleSearch } = useAppStore();

  const [isMenuOpen, setIsMenuOpen] = useState(true);
  const [isMegaMenuOpenCollege, setIsMegaMenuOpenCollege] = useState(false);
  const [isMegaMenuOpenCourse, setIsMegaMenuOpenCourse] = useState(false);
  const [isMegaMenuOpenExam, setIsMegaMenuOpenExam] = useState(false);
  const [isNormalMenuOpenMore, setIsNormalMenuOpenMore] = useState(false);

  const dropdownMenuRef = useRef(null);

  function handleMegaMenu(params) {
    setIsMegaMenuOpenCollege(false);
    setIsMegaMenuOpenCourse(false);
    setIsMegaMenuOpenExam(false);
    setIsNormalMenuOpenMore(false);
    if (params === "college") {
      if (isMegaMenuOpenCollege) {
        setIsMegaMenuOpenCollege(false);
        return;
      }
      setIsMegaMenuOpenCollege(true);
    }
    if (params === "course") {
      if (isMegaMenuOpenCourse) {
        setIsMegaMenuOpenCourse(false);
        return;
      }
      setIsMegaMenuOpenCourse(true);
    }
    if (params === "exam") {
      if (isMegaMenuOpenExam) {
        setIsMegaMenuOpenExam(false);
        return;
      }
      setIsMegaMenuOpenExam(true);
    }
    if (params === "more") {
      if (isNormalMenuOpenMore) {
        setIsNormalMenuOpenMore(false);
        return;
      }
      setIsNormalMenuOpenMore(true);
    }
  }

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isMegaMenuOpenCollege ||
        isMegaMenuOpenCourse ||
        isMegaMenuOpenExam ||
        isNormalMenuOpenMore
      ) {
        if (!dropdownMenuRef.current.contains(event.target)) {
          handleMegaMenu("");
        }
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  });

  return (
    <>
      <div className="z-[999] sticky top-[-5px] md:top-0">
        <header className="bg-[var(--active-color)] border-b border-[var(--muted-color)] left-0 overflow-x-hidden ">
          <div className="max-w-[1220px] md:px-[8%] px-2  !container mx-auto bg-[var(--active-color)]">
            <div className=" flex py-2 flex-col md:flex-row justify-between">
              <div className="flex justify-between text-xl font-bold text-white">
                <div>LOgo</div>
                <div onClick={() => setIsMenuOpen(true)}>Menu</div>
              </div>
              {isMenuOpen && (
                <div
                  onClick={() => setIsMenuOpen(false)}
                  className=" absolute w-full h-screen bg-black/50 top-0 left-0"
                ></div>
              )}
              <div
                className={`flex-1 ${
                  isMenuOpen
                    ? "absolute z-10 bg-slate-500  w-[80dvw] h-screen overflow-y-auto left-0 top-0"
                    : ""
                } overflow-hidden  transition-all duration-500 ease-in-out md:ml-0  md:flex  flex-col md:h-auto   justify-between`}
              >
                <ul
                  className={`text-white ${
                    isMenuOpen ? "block" : "hidden"
                  } ml-auto md:flex items-center gap-3 text-sm `}
                >
                  <li className=" group">
                    {/* Main Dropdown Trigger */}
                    <button className="py-2 px-4 group-hover:bg-red-500 text-white text-lg font-semibold w-full flex justify-between items-center transition-colors duration-200">
                      Home V<span className="ml-2">&#x25BC;</span>
                    </button>

                    {/* Dropdown Content (Always Visible) */}
                    <div className="md:group-hover:absolute hidden left-0 w-full group-hover:block transition-all duration-300 ease-in-out z-20 bg-[#198b31] shadow-lg">
                      <div className="container mx-auto flex gap-4 py-4 px-6">
                        {/* Sidebar Section */}
                        <div
                          className={`md:w-1/4 transform ${
                            isDetailsActive
                              ? "translate-x-[-100%] w-0"
                              : "w-full"
                          } md:translate-x-0 transition-all duration-300 ease-in-out h-full overflow-y-auto overflow-x-hidden`}
                        >
                          {colleges.map((item, index) => (
                            <button
                              key={index}
                              onClick={() => handleSetValue(item.name)}
                              className={`block w-full py-2 px-4 mt-1 rounded-md text-left hover:bg-[var(--active-color)] hover:text-white cursor-pointer transition-all duration-200 ${
                                item.name === selectedCourse
                                  ? "text-white bg-[var(--active-color)] side-arrow-menu"
                                  : "bg-[var(--lighter-bg-color)] text-[var(--active-color)]"
                              }`}
                            >
                              {item.name}
                            </button>
                          ))}
                        </div>

                        {/* Details Section */}
                        {filterCourse && (
                          <div className="flex-1 md:grid md:grid-cols-3 gap-4 transition-all duration-300 ease-in-out">
                            {/* Back Button for Mobile */}
                            <button
                              onClick={handleBackClick}
                              className="md:hidden flex items-center justify-center gap-2 mb-3 font-bold bg-[var(--active-color)] text-white rounded-full py-2 px-4 transition hover:bg-[var(--active-hover-color)]"
                            >
                              <FaArrowLeftLong />
                              Go Back
                            </button>

                            {/* Course Details */}
                            {filterCourse.map((item, index) => (
                              <div key={index}>
                                <Link href="/colleges">
                                  <p className="text-[var(--active-color)] font-semibold mb-2 hover:underline">
                                    {item.name}
                                  </p>
                                </Link>
                                <ul className="space-y-2">
                                  {item.details.map((exam, index) => (
                                    <li
                                      key={index}
                                      className="text-sm capitalize py-1 cursor-pointer hover:text-[var(--active-color)] transition-all duration-200"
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
                  </li>

                  <li>About</li>
                  <li>Contact</li>
                  <li>Review</li>
                  <li>Letter</li>
                </ul>
              </div>
            </div>
          </div>
        </header>
      </div>
    </>
  );
};

export default Navbar;
