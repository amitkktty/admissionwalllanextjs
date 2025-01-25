"use client";
import CustomBadge from "./CustomBadge";
import { IoIosArrowDown } from "react-icons/io";
import { LuMenu } from "react-icons/lu";
import { MdClose } from "react-icons/md";
import { IoSearchSharp } from "react-icons/io5";
import "@/app/CustomCss/dropdown.css";
import MegaDropDown from "./MajorComponents/MegaDropDown";
import { useEffect, useRef, useState } from "react";
import NormalDropDown from "./MajorComponents/NormalDropDown";
import useAppStore from "@/Store/useAppStore";
import Link from "next/link";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import ShareDiv from "./MajorComponents/ShareDiv";
import { GoShare } from "react-icons/go";
import { Button, buttonVariants } from "./ui/button";

const Navbar = () => {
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

  const { toggleSearch, toggleShareMenu } = useAppStore();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMegaMenuOpenCollege, setIsMegaMenuOpenCollege] = useState(false);
  const [isMegaMenuOpenCourse, setIsMegaMenuOpenCourse] = useState(false);
  const [isMegaMenuOpenExam, setIsMegaMenuOpenExam] = useState(false);
  const [isNormalMenuOpenMore, setIsNormalMenuOpenMore] = useState(false);

  const [isLogin,setLogin] = useState(false);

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
      <ul className="flex md:hidden pb-1 pt-4 bg-[var(--active-color)] mb-0 border-b justify-around flex-wrap whitespace-nowrap text-sm text-white">
        {badge.map((item, index) => (
          <li key={index}>
            <CustomBadge object={item} />
          </li>
        ))}
      </ul>
      <div className="z-30 sticky border-b border-white top-[-5px] md:top-0">
        <header className="bg-[var(--active-color)]  relative  pb-3 md:py-0    left-0 overflow-x-hidden ">
          <div className="both-side-padding !container mx-auto bg-[var(--active-color)]">
            <div className="md:flex">
              <div
                className={`flex  ${
                  isMenuOpen ? "border-b pb-3" : ""
                } pt-3 items-center md:py-5  justify-between  z-30`}
              >
                <div className="flex items-center gap-2">
                  <button
                    title="Menu"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="md:hidden"
                  >
                    {isMenuOpen ? (
                      <MdClose className="text-4xl text-white" />
                    ) : (
                      <LuMenu className="text-4xl text-white" />
                    )}
                  </button>

                  <Link href={"/"}>
                    <div className="flex gap-2  items-center   text-white">
                      <div className="p-2 h-12 w-12 rounded-full flex items-center justify-center bg-[#ffffff36]">
                        <img
                          src={"/icons/main-icon.png"}
                          className="h-9 object-contain"
                        />
                      </div>
                      <p className="text-xl font-bold capitalize  whitespace-nowrap">
                        admission wala
                      </p>
                    </div>
                  </Link>
                </div>
                <div className="md:hidden flex items-center gap-2">
                  <ul className="flex gap-2 text-white">
                    <li
                      title="Ctrl + K"
                      className=" flex flex-col items-center justify-center text-center"
                      onClick={toggleSearch}
                    >
                      <IoSearchSharp className="text-lg  font-bold" />
                      <span className="text-xs font-normal">Search</span>
                    </li>
                    <li
                      title="Share"
                      onClick={toggleShareMenu}
                      className=" flex flex-col items-center justify-center text-center"
                    >
                      <GoShare className="text-lg  font-bold" />
                      <span className=" text-xs font-normal">Share</span>
                    </li>


                    {/* <Avatar className="h-8 w-8 ">
                      <AvatarImage src="https://images.pexels.com/photos/997512/pexels-photo-997512.jpeg?auto=compress&cs=tinysrgb&w=600" />
                      <AvatarFallback className="bg-transparent border-2">
                        A
                      </AvatarFallback>
                    </Avatar> */}
                  </ul>
                </div>
              </div>
              <div
                className={`flex-1 ${
                  isMenuOpen ? "pb-10 py-5" : "ml-[100%]  h-0"
                } overflow-hidden  transition-all duration-500 ease-in-out md:ml-0  md:py-4 md:flex  flex-col md:h-auto  md:pl-5  justify-between`}
              >
                <ul className="md:flex hidden justify-end pr-2 gap-8  text-white">
                  {badge.map((item, index) => (
                    <li key={index}>
                      <CustomBadge object={item} />
                    </li>
                  ))}
                </ul>
                <ul className="flex flex-col md:flex-row py-3  justify-between md:items-center md:justify-end mx-2 md:mx-0 gap-3 text-lg  md:text-sm font-semibold  -mb-3 -mt-3 md:mt-0 text-white">
                  <li
                    onClick={() => handleMegaMenu("college")}
                    onMouseEnter={() => handleMegaMenu("college")}
                    className="flex college-nav items-center gap-1  "
                  >
                    Colleges
                    <IoIosArrowDown
                      className={`text-lg transition-all duration-300 ease-in ${
                        isMegaMenuOpenCollege ? "rotate-[-180deg]" : ""
                      }`}
                    />
                    {}
                  </li>
                  <li
                    onClick={() => handleMegaMenu("course")}
                    onMouseEnter={() => handleMegaMenu("course")}
                    className="flex college-nav items-center gap-1  "
                  >
                    Courses
                    <IoIosArrowDown
                      className={`text-lg transition-all duration-300 ease-in ${
                        isMegaMenuOpenCourse ? "rotate-[-180deg]" : ""
                      }`}
                    />
                    {}
                  </li>
                  <li
                    onClick={() => handleMegaMenu("exam")}
                    onMouseEnter={() => handleMegaMenu("exam")}
                    className="flex college-nav items-center gap-1  "
                  >
                    Exams
                    <IoIosArrowDown
                      className={`text-lg transition-all duration-300 ease-in ${
                        isMegaMenuOpenExam ? "rotate-[-180deg]" : ""
                      }`}
                    />
                    {}
                  </li>

                  <li className="flex items-center gap-1 group ">Updates</li>

                  <li
                    className=" group "
                    onClick={() => handleMegaMenu("more")}
                    onMouseEnter={() => handleMegaMenu("more")}
                  >
                    <div className="flex items-center gap-1">
                      More
                      <IoIosArrowDown
                        className={`text-lg transition-all duration-300 ease-in ${
                          isNormalMenuOpenMore ? "rotate-[-180deg]" : ""
                        }`}
                      />
                    </div>
                  </li>

                  <Avatar className="h-8 w-8 hidden md:block ">
                    <AvatarImage src="https://images.pexels.com/photos/997512/pexels-photo-997512.jpeg?auto=compress&cs=tinysrgb&w=600" />
                    <AvatarFallback className="bg-transparent border-2">
                      A
                    </AvatarFallback>
                  </Avatar>

                  <li
                    title="Ctrl + K"
                    className=" md:flex flex-col hidden items-center justify-center text-center"
                    onClick={toggleSearch}
                  >
                    <IoSearchSharp className="text-lg  font-bold" />
                    <span className="text-xs font-normal">Search</span>
                  </li>
                  <li
                    title="Share"
                    onClick={toggleShareMenu}
                    className=" md:flex hidden flex-col items-center justify-center text-center"
                  >
                    <GoShare className="text-lg  font-bold" />
                    <span className=" text-xs font-normal">Share</span>
                  </li>

                </ul>
              </div>
            </div>
          </div>
          {/* <div className="h-[1px] hidden md:block bg-[white] absolute top-[50%] md:left-[35.2dvw] lg:left-[30.5dvw] xl:left-[25.4dvw] 2xl:left-[22.1dvw]  w-full "></div> */}

          {isMegaMenuOpenCourse && (
            <MegaDropDown
              object={courses}
              menuOpen={setIsMegaMenuOpenCourse}
              refEle={dropdownMenuRef}
            />
          )}
          {isMegaMenuOpenCollege && (
            <MegaDropDown
              object={colleges}
              menuOpen={setIsMegaMenuOpenCollege}
              refEle={dropdownMenuRef}
            />
          )}
          {isMegaMenuOpenExam && (
            <MegaDropDown
              object={exams}
              menuOpen={setIsMegaMenuOpenExam}
              refEle={dropdownMenuRef}
            />
          )}
          {isNormalMenuOpenMore && (
            <NormalDropDown
              object={moreMenuItems}
              menuOpen={setIsNormalMenuOpenMore}
              refEle={dropdownMenuRef}
            />
          )}
        </header>
        {/* <ShareDiv /> */}
      </div>
    </>
  );
};

export default Navbar;
