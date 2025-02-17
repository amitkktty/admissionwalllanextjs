"use client";
import "@/app/CustomCss/dropdown.css";
import useAppStore from "@/Store/useAppStore";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { IoSearchSharp } from "react-icons/io5";
import { LuMenu } from "react-icons/lu";
import { MdClose } from "react-icons/md";
import CustomBadge from "./CustomBadge";
import MegaDropDown from "./MajorComponents/MegaDropDown";
import NormalDropDown from "./MajorComponents/NormalDropDown";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { GoShare } from "react-icons/go";

import { CgMoreO } from "react-icons/cg";
import { FiHome, FiSearch } from "react-icons/fi";
import { RiGraduationCapLine } from "react-icons/ri";
import { RxUpdate } from "react-icons/rx";

import {
  CdropdownMenu,
  CdropdownMenuContent,
  CdropdownMenuItem,
  CdropdownMenuTrigger,
} from "@/components/ui/custom-dropdown-menu";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { usePathname } from "next/navigation";
import { TbMessage2Question } from "react-icons/tb";

const MenuAccordion = ({ data }) => {
  function checkUrl(params) {
    if (params.includes("exam")) return "exams";
    if (params.includes("course")) return "courses";
    return "colleges";
  }
  return (
    <Accordion type="multiple" className="w-full">
      {data.map((category, categoryIndex) => (
        <AccordionItem
          key={categoryIndex}
          value={category.name}
          className="border-b-0"
        >
          <AccordionTrigger className="px-1 h-8 text-sm font-medium rounded-md">
            {category.name}
          </AccordionTrigger>
          <AccordionContent className="border-b-0">
            <Accordion type="multiple">
              {category.subCategory.map((sub, subIndex) => (
                <AccordionItem
                  key={subIndex}
                  value={sub.name}
                  className="border-b-0"
                >
                  <AccordionTrigger className="px-2 h-8 text-sm font-medium rounded-md">
                    {sub.name}
                  </AccordionTrigger>
                  <AccordionContent className="border-b-0 px-1">
                    {sub.details.map((detail, detailIndex) => (
                      <Link
                        key={detailIndex}
                        href={sub.url + detail.id + "-" + detail.name}
                        className="hover:underline cursor-pointer "
                      >
                        <CdropdownMenuItem className="cursor-pointer py-1 my-1 bg-white capitalize">
                          {detail.name}
                        </CdropdownMenuItem>
                      </Link>
                    ))}
                    <Link
                      href={`/${checkUrl(sub.url)}`}
                      className="hover:underline cursor-pointer "
                    >
                      <CdropdownMenuItem className="cursor-pointer text-center py-1 my-1 bg-slate-300 capitalize">
                        View All
                      </CdropdownMenuItem>
                    </Link>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};

const Navbar = () => {
  const badge = [
    "counselling",
    "scholorship",
    "online application",
    "admission guidance",
  ];
  const pathname = usePathname(); // Get the current URL path

  const isActiveRoute = (path) => pathname === path;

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
      name: "Engineering",
      subCategory: [
        {
          name: "Popular Exams",
          url: "exam_details/",

          details: [
            { id: 1, name: "JEE Main/Advance" },
            { id: 2, name: "WBJEE" },
            { id: 3, name: "MHTCET" },
            { id: 4, name: "COMED-K" },
            { id: 5, name: "BCECE" },
            { id: 6, name: "CUET" },
            { id: 7, name: "GATE" },
          ],
        },
        {
          name: "University Exams",
          url: "exam_details/",

          details: [
            { id: 1, name: "VITEEE 2025" },
            { id: 2, name: "BITSAT 2025" },
            { id: 3, name: "MANIPAL 2025" },
            { id: 4, name: "SRMJEE 2025" },
            { id: 5, name: "AEEE 2025" },
            { id: 6, name: "BVP CET 2025" },
            { id: 7, name: "KIITEE 2025" },
            { id: 8, name: "SAAT 2025" },
          ],
        },
        {
          name: "Popular Location",
          url: "colleges?city_id=",
          details: [
            { id: 1, name: "Popular College in Bangalore" },
            { id: 2, name: "Popular College in Delhi NCR" },
            { id: 3, name: "Popular College in Kolkata" },
            { id: 4, name: "Popular College in Pune" },
            { id: 5, name: "Popular College in Bhubaneshwar" },
            { id: 6, name: "Popular College in Chennai" },
            { id: 7, name: "Popular College in Punjab" },
            { id: 8, name: "Popular College in Haryana" },
          ],
        },
        {
          name: "Popular Courses",
          url: "course_details/",
          details: [
            { id: 1, name: "B.Tech/ B.E." },
            { id: 2, name: "M.Tech/ M.E." },
            { id: 3, name: "Diploma Engineering" },
            { id: 4, name: "B.Tech/ B.E. + M.Tech/ M.E." },
            { id: 5, name: "B.Tech/ B.E. + MBA" },
            { id: 6, name: "B.Tech Lateral Entry" },
          ],
        },
        {
          name: "Popular Colleges",
          url: "college_details/",
          details: [
            { id: 1, name: "BITS Pilani" },
            { id: 2, name: "VIT Vellore" },
            { id: 3, name: "Manipal University" },
            { id: 4, name: "SRM Chennai" },
            { id: 5, name: "BVP Pune" },
            { id: 6, name: "Amrita Coimbatore" },
            { id: 7, name: "KIIT Bhubaneshwar" },
            { id: 8, name: "PES University" },
            { id: 9, name: "Narsee Monjee Mumbai" },
            { id: 10, name: "LNMIIT Jaipur" },
            { id: 11, name: "Ramaiah Bangalore" },
            { id: 12, name: "ITER Bhubaneshwar" },
            { id: 13, name: "MAIT Delhi" },
            { id: 14, name: "MSIT Delhi" },
            { id: 15, name: "RVCE Bangalore" },
            { id: 16, name: "DTU Delhi" },
          ],
        },
        {
          name: "Our Recommended Colleges",
          url: "college_details/",
          details: [
            { id: 1, name: "GL Bajaj - Gr Noida" },
            { id: 2, name: "IEM Kolkata" },
            { id: 3, name: "HIT Haldia" },
            { id: 4, name: "Techno India - Salt Lake" },
            { id: 5, name: "Shiv Nadar - Gr Noida" },
            { id: 6, name: "Thapar - Punjab" },
            { id: 7, name: "JSSATE Noida" },
            { id: 8, name: "BMSCE - Bangalore" },
            { id: 9, name: "PICT Pune" },
            { id: 10, name: "Galgotias - Gr Noida" },
            { id: 11, name: "Heritage Kolkata" },
            { id: 12, name: "AKGEC - Ghaziabad" },
            { id: 13, name: "SMVIT - Bangalore" },
            { id: 14, name: "GNIOT - Gr Noida" },
            { id: 15, name: "MIT Pune" },
            { id: 16, name: "JIIT Noida" },
          ],
        },
      ],
    },
    {
      name: "Medical",
      subCategory: [
        {
          name: "Popular Exams",
          url: "exam_details/",
          details: [
            { id: 1, name: "NEET- UG" },
            { id: 2, name: "NEET- PG" },
            { id: 3, name: "AIAPGET" },
            { id: 4, name: "NExT" },
            { id: 5, name: "FMGE" },
            { id: 6, name: "INI CET" },
            { id: 7, name: "AIIMS" },
            { id: 8, name: "CUET" },
          ],
        },
        {
          name: "University Exams",
          url: "exam_details/",
          details: [
            { id: 1, name: "KEAM" },
            { id: 2, name: "BCECE" },
            { id: 3, name: "DCECE" },
            { id: 4, name: "JK-CET" },
          ],
        },
        {
          name: "Popular Location",
          url: "colleges?city_id=",
          details: [
            { id: 1, name: "Popular College in Bihar" },
            { id: 2, name: "Popular College in Uttar Pradesh" },
            { id: 3, name: "Popular College in Uttrakhand" },
            { id: 4, name: "Popular College in Karnataka" },
            { id: 5, name: "Popular College in Chattishgarh" },
            { id: 6, name: "Popular College in Telangana" },
            { id: 7, name: "Popular College in Punjab" },
            { id: 8, name: "Popular College in Haryana" },
          ],
        },
        {
          name: "Popular Courses",
          url: "course_details/",
          details: [
            {
              id: 1,
              name: "MBBS - Bachelor of Medicine and Bachelor of Surgery",
            },
            { id: 2, name: "BDS - Bachelor of Dental Surgery" },
            {
              id: 3,
              name: "BAMS - Bachelor of Ayurvedic Medicine and Surgery",
            },
            {
              id: 4,
              name: "BHMS - Bachelor of Homeopathic Medicine and Surgery",
            },
            { id: 5, name: "BUMS - Bachelor of Unani Medicine and Surgery" },
            { id: 6, name: "BSMS - Bachelor of Siddha Medicine and Surgery" },
            {
              id: 7,
              name: "BVSc & AH - Bachelor of Veterinary Science & Animal Husbandry",
            },
            { id: 8, name: "Paramedical Courses" },
            { id: 9, name: "MD - Doctor of Medicine" },
            { id: 10, name: "MS - Master of Surgery" },
            { id: 11, name: "MDS - Master of Dental Surgery" },
          ],
        },
        {
          name: "Popular Colleges",
          url: "college_details/",
          details: [
            { id: 1, name: "AIIMS" },
            { id: 2, name: "JIPMER" },
            { id: 3, name: "B.J. Medical College - Ahmedabad" },
            { id: 4, name: "S.M.S. Medical College - Jaipur" },
            { id: 5, name: "IMS BHU - Varanasi" },
            { id: 6, name: "KGMU - Lucknow" },
            { id: 7, name: "Medical College - Kolkata" },
            { id: 8, name: "SETH G.S. Medical College - Mumbai" },
            { id: 9, name: "Dr. B.S.A. Medical College - Delhi" },
            { id: 10, name: "Kasturba Medical College - Manipal" },
            { id: 11, name: "JSS Medical College - Mysuru" },
            { id: 12, name: "IMS SUM Bhubaneswar" },
            { id: 13, name: "KIMS Bhubaneswar" },
            { id: 14, name: "Bharati Vidyapeeth DU Medical College - Pune" },
            { id: 15, name: "DY Patil Medical College - Navi Mumbai" },
            { id: 16, name: "SMS Sharda Hospital - Gr Noida" },
          ],
        },
        {
          name: "Our Recommended Colleges",
          url: "college_details/",
          details: [
            { id: 1, name: "Katihar Medical College - Katihar" },
            { id: 2, name: "Mata Gujri Memorial Medical College, Kishanganj" },
            { id: 3, name: "ICARE Institute of Medical Science - Midanpore" },
            { id: 4, name: "IQ City Medical College - Burdwan" },
            { id: 5, name: "Rajshree Medical Research Institute - Bareilly" },
            {
              id: 6,
              name: "Rohilkhand Medical College and Hospital - Bareilly",
            },
            { id: 7, name: "Heritage Medical College - Varanasi" },
            { id: 8, name: "Hind Institute of Medical Science - Barabanki" },
            { id: 9, name: "MS Ramaiah Medical College - Bengaluru" },
            { id: 10, name: "Raipur Institute of Medical Sciences - Raipur" },
            { id: 11, name: "Dr. B.R. Ambedkar Medical College - Bangalore" },
            { id: 12, name: "BGS Medical College & Hospital - Bangalore" },
            {
              id: 13,
              name: "East Point College of Medical Science - Bangalore",
            },
            { id: 14, name: "Lord Buddha Koshi Medical College - Saharsa" },
            {
              id: 15,
              name: "Himalayan Institute of Medical Sciences - Dehradun",
            },
            { id: 16, name: "Narayan Medical College & Hospital - Sasaram" },
          ],
        },
      ],
    },
    {
      name: "Management",
      subCategory: [
        {
          name: "Popular Exams",
          url: "exam_details/",
          details: [
            { id: 1, name: "CMAT" },
            { id: 2, name: "CAT" },
            { id: 3, name: "XAT" },
            { id: 4, name: "MAT" },
            { id: 5, name: "GMAT" },
            { id: 6, name: "ATMA" },
            { id: 7, name: "IBSAT" },
          ],
        },
        {
          name: "Other Exams",
          url: "exam_details/",
          details: [
            { id: 1, name: "SRMJEEM" },
            { id: 2, name: "KITEEE" },
            { id: 3, name: "BUMAT/B-MAT" },
            { id: 4, name: "SNAP" },
            { id: 5, name: "MAH-BBA/MBA-CET" },
            { id: 6, name: "NMAT/NPAT" },
          ],
        },
        {
          name: "Popular Location",
          url: "colleges?city_id=",
          details: [
            { id: 1, name: "Popular College in Bangalore" },
            { id: 2, name: "Popular College in Delhi NCR" },
            { id: 3, name: "Popular College in Kolkata" },
            { id: 4, name: "Popular College in Pune" },
            { id: 5, name: "Popular College in Bhubaneshwar" },
            { id: 6, name: "Popular College in Chennai" },
            { id: 7, name: "Popular College in Jaipur" },
          ],
        },
        {
          name: "Popular Courses",
          url: "course_details/",
          details: [
            { id: 1, name: "BBA - Bachelor of Business Administration" },
            { id: 2, name: "BBM - Bachelor of Business Management" },
            { id: 3, name: "MBA - Master of Business Administration" },
            { id: 4, name: "PGDM - Post Graduate Diploma in Management" },
            { id: 5, name: "Executive MBA" },
            { id: 6, name: "MMS - Master of Management Studies" },
            { id: 7, name: "BBA + MBA" },
          ],
        },
        {
          name: "Popular Colleges",
          url: "college_details/",
          details: [
            { id: 1, name: "IIM Ahmedabad, Bangalore, Kolkata, Lucknow" },
            { id: 2, name: "NMIMS - Mumbai" },
            { id: 3, name: "SIBM - Pune" },
            { id: 4, name: "Amrita Vishwa Vidyapeetham - Coimbatore" },
            { id: 5, name: "IMT Ghaziabad" },
            { id: 6, name: "BHU Varanasi" },
            { id: 7, name: "GGSIPU - Delhi" },
            { id: 8, name: "KIIT School of Management - Bhubaneswar" },
            { id: 9, name: "AMU - Aligarh" },
            { id: 10, name: "MIT School of Management - Pune" },
            { id: 11, name: "IMS Ghaziabad" },
            { id: 12, name: "Shiv Nadar University - Greater Noida" },
            { id: 13, name: "XLRI - Jamshedpur" },
            { id: 14, name: "MICA - Ahmedabad" },
            { id: 15, name: "BIMTECH - Greater Noida" },
            { id: 16, name: "K.J. Somaiya Institute - Mumbai" },
          ],
        },
        {
          name: "Our Recommended Colleges",
          url: "college_details/",
          details: [
            { id: 1, name: "I Business Institute - Greater Noida" },
            { id: 2, name: "PIBM - Pune" },
            { id: 3, name: "ISM - Pune" },
            { id: 4, name: "Ramachandran International Institute - Pune" },
            { id: 5, name: "NDIM - Delhi" },
            {
              id: 6,
              name: "Fortune Institute of International Business - Delhi",
            },
            { id: 7, name: "Doon Business School - Delhi" },
            { id: 8, name: "IILM University - Gurugram, Greater Noida" },
            { id: 9, name: "GIMS - Greater Noida" },
            { id: 10, name: "SGBS - Greater Noida" },
            { id: 11, name: "Siksha 'O' Anusandhan - Bhubaneswar" },
            { id: 12, name: "ITM Business School - Navi Mumbai" },
            { id: 13, name: "Alliance School of Business - Bangalore" },
            { id: 14, name: "Kirloskar Institute of Management - Pune" },
            { id: 15, name: "GIBS Business School - Bangalore" },
            { id: 16, name: "ISME - Mumbai" },
          ],
        },
      ],
    },
    {
      name: "Law",
      subCategory: [
        {
          name: "Popular Exams",
          url: "exam_details/",
          details: [
            { id: 1, name: "CLAT" },
            { id: 2, name: "CUET LLB" },
            { id: 3, name: "CUSAT CAT" },
            { id: 4, name: "LSAT-India" },
            { id: 5, name: "AILET PG" },
            { id: 6, name: "AIBE" },
            { id: 7, name: "NMIMS-LAT" },
          ],
        },
        {
          name: "University Exams",
          url: "exam_details/",
          details: [
            { id: 1, name: "MHCET Law" },
            { id: 2, name: "BV-LAWUG" },
            { id: 3, name: "KIITEE" },
            { id: 4, name: "SLAT" },
            { id: 5, name: "SRMHCAT" },
            { id: 6, name: "CUCET" },
            { id: 7, name: "BV-LLM/LLB" },
          ],
        },
        {
          name: "Popular Location",
          url: "colleges?city_id=",
          details: [
            { id: 1, name: "Popular College in Bangalore" },
            { id: 2, name: "Popular College in Delhi NCR" },
            { id: 3, name: "Popular College in Kolkata" },
            { id: 4, name: "Popular College in Pune" },
            { id: 5, name: "Popular College in Dehradun" },
            { id: 6, name: "Popular College in Bhubaneshwar" },
            { id: 7, name: "Popular College in Chennai" },
            { id: 8, name: "Popular College in Jaipur" },
          ],
        },
        {
          name: "Popular Courses",
          url: "course_details/",
          details: [
            { id: 1, name: "L.L.B." },
            { id: 2, name: "L.L.M." },
            { id: 3, name: "B.A. + L.L.B." },
            { id: 4, name: "B.Sc. + L.L.B." },
            { id: 5, name: "B.B.A. + L.L.B." },
            { id: 6, name: "B.B.M. + L.L.B." },
            { id: 7, name: "B.COM. + L.L.B." },
            { id: 8, name: "Diploma in Law" },
            { id: 9, name: "PG in Law" },
          ],
        },
        {
          name: "Popular Colleges",
          url: "college_details/",
          details: [
            { id: 1, name: "Jamia Millia Islamia - New Delhi" },
            { id: 2, name: "Symbiosis Law School - Pune" },
            { id: 3, name: "RMLNLU - Lucknow" },
            { id: 4, name: "GGSIPU - New Delhi" },
            { id: 5, name: "AMU - Aligarh" },
            { id: 6, name: "NLIU - Bhopal" },
            { id: 7, name: "Christ University - Bengaluru" },
            { id: 8, name: "BHU - Varanasi" },
            { id: 9, name: "NLU Cuttack" },
            { id: 10, name: "NUSRL - Ranchi" },
            { id: 11, name: "UPES Law College - Dehradun" },
            { id: 12, name: "BR Ambedkar College of Law - Vishakhapatnam" },
            { id: 13, name: "GNLU - Gandhinagar" },
            { id: 14, name: "BBAU - Lucknow" },
            { id: 15, name: "RGNUL - Patiala" },
            { id: 16, name: "MNLU - Mumbai" },
          ],
        },
        {
          name: "Our Recommended Colleges",
          url: "college_details/",
          details: [
            { id: 1, name: "Symbiosis Law School - Pune" },
            { id: 2, name: "Siksha 'O' Anusandhan - Bhubaneswar" },
            { id: 3, name: "KIIT School of Law - Bhubaneswar" },
            { id: 4, name: "Ramaiah College of Law - Bangalore" },
            { id: 5, name: "JSS Law College - Mysore" },
            { id: 6, name: "Bennet University - Gr. Noida" },
            { id: 7, name: "Delhi Metropolitan Education - Noida" },
            { id: 8, name: "Amity University - Gurgaon" },
            { id: 9, name: "GD Goenka University - Gurgaon" },
            { id: 10, name: "IILM University - Gurgaon" },
            { id: 11, name: "JECRC University - Jaipur" },
            { id: 12, name: "Dr. D. Y. Patil Law College - Pune" },
            { id: 13, name: "Pimpri Chinchwad University - Pune" },
            { id: 14, name: "UBS Law College - Lucknow" },
            { id: 15, name: "PES University - Bangalore" },
            { id: 16, name: "Alliance School of Law - Bengaluru" },
          ],
        },
      ],
    },
    {
      name: "Nursing",
      subCategory: [
        {
          name: "Popular Exams",
          url: "exam_details/",
          details: [
            { id: 1, name: "NEET-UG" },
            { id: 2, name: "AIIMS Nursing" },
            { id: 3, name: "JIPMER Nursing" },
            { id: 4, name: "UP NHM Nursing Exam" },
            { id: 5, name: "MNS" },
            { id: 6, name: "PGIMER Nursing" },
            { id: 7, name: "Nursing Entrance Test" },
          ],
        },
        {
          name: "University Exams",
          url: "exam_details/",
          details: [
            { id: 1, name: "AIIMS Nursing Exam" },
            { id: 2, name: "JIPMER Nursing Exam" },
            { id: 3, name: "DU Nursing Entrance" },
            { id: 4, name: "Madhya Pradesh Nursing Exam" },
            { id: 5, name: "BHU Nursing Entrance" },
          ],
        },
        {
          name: "Popular Location",
          url: "colleges?city_id=",
          details: [
            { id: 1, name: "Popular College in Bangalore" },
            { id: 2, name: "Popular College in Delhi NCR" },
            { id: 3, name: "Popular College in Kolkata" },
            { id: 4, name: "Popular College in Pune" },
            { id: 5, name: "Popular College in Chennai" },
            { id: 6, name: "Popular College in Jaipur" },
            { id: 7, name: "Popular College in Ahmedabad" },
            { id: 8, name: "Popular College in Mumbai" },
          ],
        },
        {
          name: "Popular Courses",
          url: "course_details/",
          details: [
            { id: 1, name: "B.Sc. Nursing" },
            { id: 2, name: "M.Sc. Nursing" },
            { id: 3, name: "Diploma in Nursing" },
            { id: 4, name: "GNM" },
            { id: 5, name: "ANM" },
            { id: 6, name: "BPT" },
            { id: 7, name: "Nursing Assistant" },
            { id: 8, name: "Post Basic B.Sc. Nursing" },
            { id: 9, name: "MPT" },
          ],
        },
        {
          name: "Popular Colleges",
          url: "college_details/",
          details: [
            { id: 1, name: "AIIMS College of Nursing - New Delhi" },
            { id: 2, name: "JIPMER Nursing College - Puducherry" },
            { id: 3, name: "College of Nursing - KEM Hospital, Mumbai" },
            { id: 4, name: "Christian Medical College - Vellore" },
            { id: 5, name: "Manipal College of Nursing - Manipal" },
            { id: 6, name: "Bangalore City College of Nursing - Bangalore" },
            { id: 7, name: "Jamia Millia Islamia - New Delhi" },
            { id: 8, name: "Amrita College of Nursing - Kochi" },
            {
              id: 9,
              name: "Sree Chitra Tirunal Institute of Medical Sciences - Trivandrum",
            },
            { id: 10, name: "PGIMER Nursing College - Chandigarh" },
          ],
        },
        {
          name: "Our Recommended Colleges",
          url: "college_details/",
          details: [
            { id: 1, name: "AIIMS College of Nursing - New Delhi" },
            { id: 2, name: "KEM College of Nursing - Mumbai" },
            { id: 3, name: "Manipal College of Nursing - Manipal" },
            { id: 4, name: "Jamia Millia Islamia - New Delhi" },
            { id: 5, name: "Sree Chitra Tirunal Institute - Trivandrum" },
            { id: 6, name: "Amrita College of Nursing - Kochi" },
            { id: 7, name: "Christian Medical College - Vellore" },
            { id: 8, name: "Bangalore City College of Nursing - Bangalore" },
            { id: 9, name: "MGM College of Nursing - Navi Mumbai" },
            {
              id: 10,
              name: "Siksha O Anusandhan College of Nursing - Bhubaneswar",
            },
            { id: 11, name: "BHU College of Nursing - Varanasi" },
            { id: 12, name: "JIPMER College of Nursing - Puducherry" },
            { id: 13, name: "Narayana Nursing College - Nellore" },
            { id: 14, name: "Sri Ramachandra Medical College - Chennai" },
            { id: 15, name: "Madurai Medical College - Madurai" },
            { id: 16, name: "UPUMS College of Nursing - Saifai" },
          ],
        },
      ],
    },
    {
      name: "Agriculture",
      subCategory: [
        {
          name: "Popular Exams",
          url: "exam_details/",
          details: [
            { id: 1, name: "ICAR AIEEA" },
            { id: 2, name: "JEE Agriculture" },
            { id: 3, name: "CUCET Agriculture" },
            { id: 4, name: "BHU Agriculture Entrance" },
            { id: 5, name: "UPCATET" },
            { id: 6, name: "MHT CET Agriculture" },
            { id: 7, name: "AP EAMCET Agriculture" },
          ],
        },
        {
          name: "University Exams",
          url: "exam_details/",
          details: [
            { id: 1, name: "ICAR AIEEA UG" },
            { id: 2, name: "BHU Agriculture Exam" },
            { id: 3, name: "CUCET Agriculture UG" },
            { id: 4, name: "MHT CET Agriculture Exam" },
            { id: 5, name: "UPCATET Exam" },
            { id: 6, name: "AP EAMCET Agriculture Exam" },
          ],
        },
        {
          name: "Popular Location",
          url: "colleges?city_id=",
          details: [
            { id: 1, name: "Popular College in Bangalore" },
            { id: 2, name: "Popular College in Delhi NCR" },
            { id: 3, name: "Popular College in Pune" },
            { id: 4, name: "Popular College in Chennai" },
            { id: 5, name: "Popular College in Hyderabad" },
            { id: 6, name: "Popular College in Jaipur" },
            { id: 7, name: "Popular College in Varanasi" },
            { id: 8, name: "Popular College in Lucknow" },
          ],
        },
        {
          name: "Popular Courses",
          url: "course_details/",
          details: [
            { id: 1, name: "B.Sc. Agriculture" },
            { id: 2, name: "M.Sc. Agriculture" },
            { id: 3, name: "B.Tech in Agriculture Engineering" },
            { id: 4, name: "M.Tech in Agriculture Engineering" },
            { id: 5, name: "Diploma in Agriculture" },
            { id: 6, name: "Ph.D. in Agriculture" },
            { id: 7, name: "Agribusiness Management" },
            { id: 8, name: "Horticulture" },
            { id: 9, name: "Agri-Food Marketing" },
          ],
        },
        {
          name: "Popular Colleges",
          url: "college_details/",
          details: [
            {
              id: 1,
              name: "Indian Agricultural Research Institute - New Delhi",
            },
            { id: 2, name: "Agricultural University - Pune" },
            { id: 3, name: "Tamil Nadu Agricultural University - Coimbatore" },
            { id: 4, name: "Punjab Agricultural University - Ludhiana" },
            { id: 5, name: "Uttar Pradesh Agricultural University - Kanpur" },
            { id: 6, name: "Bihar Agricultural University - Sabour" },
            {
              id: 7,
              name: "Dr. Y. S. Parmar University of Horticulture and Forestry - Solan",
            },
            { id: 8, name: "University of Agricultural Sciences - Bangalore" },
            {
              id: 9,
              name: "G.B. Pant University of Agriculture and Technology - Pantnagar",
            },
            { id: 10, name: "National Dairy Research Institute - Karnal" },
          ],
        },
        {
          name: "Our Recommended Colleges",
          url: "college_details/",
          details: [
            {
              id: 1,
              name: "Indian Agricultural Research Institute - New Delhi",
            },
            { id: 2, name: "Tamil Nadu Agricultural University - Coimbatore" },
            { id: 3, name: "Punjab Agricultural University - Ludhiana" },
            { id: 4, name: "Uttar Pradesh Agricultural University - Kanpur" },
            {
              id: 5,
              name: "G.B. Pant University of Agriculture and Technology - Pantnagar",
            },
            { id: 6, name: "University of Agricultural Sciences - Bangalore" },
            { id: 7, name: "Bihar Agricultural University - Sabour" },
            {
              id: 8,
              name: "Dr. Y.S. Parmar University of Horticulture and Forestry - Solan",
            },
            { id: 9, name: "University of Mumbai - Mumbai" },
            { id: 10, name: "National Dairy Research Institute - Karnal" },
            {
              id: 11,
              name: "Indian Institute of Horticultural Research - Bangalore",
            },
            { id: 12, name: "North Eastern Hill University - Shillong" },
            { id: 13, name: "Assam Agricultural University - Jorhat" },
            { id: 14, name: "Kerala Agricultural University - Vellanikkara" },
            { id: 15, name: "College of Agriculture - Pune" },
            {
              id: 16,
              name: "Sardar Vallabhbhai Patel University of Agriculture & Technology - Meerut",
            },
          ],
        },
      ],
    },
    {
      name: "Design",
      subCategory: [
        {
          name: "Popular Exams",
          url: "exam_details/",
          details: [
            { id: 1, name: "NID Entrance Exam" },
            { id: 2, name: "NIFT Entrance Exam" },
            { id: 3, name: "CEED" },
            { id: 4, name: "UCEED" },
            { id: 5, name: "AIEED" },
            { id: 6, name: "PEARL Academy Entrance Exam" },
            { id: 7, name: "MIT Institute of Design Entrance Exam" },
          ],
        },
        {
          name: "University Exams",
          url: "exam_details/",
          details: [
            { id: 1, name: "NID Entrance Exam" },
            { id: 2, name: "NIFT Entrance Exam" },
            { id: 3, name: "CEED Exam" },
            { id: 4, name: "UCEED Exam" },
            { id: 5, name: "AIEED Exam" },
            { id: 6, name: "Pearl Academy Entrance Exam" },
            { id: 7, name: "MIT Institute of Design Entrance Exam" },
          ],
        },
        {
          name: "Popular Location",
          url: "colleges?city_id=",
          details: [
            { id: 1, name: "Popular Design Colleges in Bangalore" },
            { id: 2, name: "Popular Design Colleges in Delhi NCR" },
            { id: 3, name: "Popular Design Colleges in Pune" },
            { id: 4, name: "Popular Design Colleges in Mumbai" },
            { id: 5, name: "Popular Design Colleges in Ahmedabad" },
            { id: 6, name: "Popular Design Colleges in Chennai" },
            { id: 7, name: "Popular Design Colleges in Jaipur" },
            { id: 8, name: "Popular Design Colleges in Kolkata" },
          ],
        },
        {
          name: "Popular Courses",
          url: "course_details/",
          details: [
            { id: 1, name: "B.Des. (Bachelor of Design)" },
            { id: 2, name: "M.Des. (Master of Design)" },
            { id: 3, name: "BFA (Bachelor of Fine Arts)" },
            { id: 4, name: "MFA (Master of Fine Arts)" },
            { id: 5, name: "B.Voc in Design" },
            { id: 6, name: "M.Voc in Design" },
            { id: 7, name: "Interior Design" },
            { id: 8, name: "Fashion Design" },
            { id: 9, name: "Product Design" },
            { id: 10, name: "Graphic Design" },
            { id: 11, name: "Communication Design" },
            { id: 12, name: "Animation and Multimedia" },
          ],
        },
        {
          name: "Popular Colleges",
          url: "college_details/",
          details: [
            { id: 1, name: "National Institute of Design - Ahmedabad" },
            {
              id: 2,
              name: "National Institute of Fashion Technology - New Delhi",
            },
            { id: 3, name: "Pearl Academy - Delhi" },
            { id: 4, name: "MIT Institute of Design - Pune" },
            {
              id: 5,
              name: "Srishti Institute of Art, Design, and Technology - Bangalore",
            },
            { id: 6, name: "UCEED (IIT Bombay)" },
            { id: 7, name: "NIFT Mumbai" },
            { id: 8, name: "Symbiosis Institute of Design - Pune" },
            { id: 9, name: "Banasthali Vidyapith - Jaipur" },
            { id: 10, name: "UPES School of Design - Dehradun" },
            { id: 11, name: "ISDI School of Design and Innovation - Mumbai" },
            { id: 12, name: "Arch College of Design and Business - Jaipur" },
            { id: 13, name: "The Design Village - Noida" },
            { id: 14, name: "Amity University School of Design - Noida" },
            {
              id: 15,
              name: "GD Goenka School of Fashion and Design - Gurgaon",
            },
          ],
        },
        {
          name: "Our Recommended Colleges",
          url: "college_details/",
          details: [
            { id: 1, name: "National Institute of Design - Ahmedabad" },
            {
              id: 2,
              name: "National Institute of Fashion Technology - New Delhi",
            },
            { id: 3, name: "Pearl Academy - Delhi" },
            { id: 4, name: "MIT Institute of Design - Pune" },
            {
              id: 5,
              name: "Srishti Institute of Art, Design, and Technology - Bangalore",
            },
            { id: 6, name: "UCEED (IIT Bombay)" },
            { id: 7, name: "NIFT Mumbai" },
            { id: 8, name: "Symbiosis Institute of Design - Pune" },
            { id: 9, name: "Banasthali Vidyapith - Jaipur" },
            { id: 10, name: "UPES School of Design - Dehradun" },
            { id: 11, name: "ISDI School of Design and Innovation - Mumbai" },
            { id: 12, name: "Arch College of Design and Business - Jaipur" },
            { id: 13, name: "The Design Village - Noida" },
            { id: 14, name: "Amity University School of Design - Noida" },
            {
              id: 15,
              name: "GD Goenka School of Fashion and Design - Gurgaon",
            },
          ],
        },
      ],
    },
    {
      name: "Art, Science, Commerce, and Humanities",
      subCategory: [
        {
          name: "Popular Exams",
          url: "exam_details/",
          details: [
            { id: 1, name: "JEE Main" },
            { id: 2, name: "NEET" },
            { id: 3, name: "CLAT" },
            { id: 4, name: "CUET" },
            { id: 5, name: "XAT" },
            { id: 6, name: "CAT" },
            { id: 7, name: "MAT" },
            { id: 8, name: "CMA" },
            { id: 9, name: "GATE" },
            { id: 10, name: "UGC NET" },
          ],
        },
        {
          name: "University Exams",
          url: "exam_details/",
          details: [
            { id: 1, name: "JEE Main Exam" },
            { id: 2, name: "NEET UG" },
            { id: 3, name: "CLAT Exam" },
            { id: 4, name: "DUET Exam" },
            { id: 5, name: "CUCET Exam" },
            { id: 6, name: "IPU CET" },
            { id: 7, name: "GATE Exam" },
          ],
        },
        {
          name: "Popular Locations",
          url: "colleges?city_id=",
          details: [
            { id: 1, name: "Popular Colleges in Delhi" },
            { id: 2, name: "Popular Colleges in Mumbai" },
            { id: 3, name: "Popular Colleges in Bangalore" },
            { id: 4, name: "Popular Colleges in Pune" },
            { id: 5, name: "Popular Colleges in Chennai" },
            { id: 6, name: "Popular Colleges in Kolkata" },
            { id: 7, name: "Popular Colleges in Hyderabad" },
            { id: 8, name: "Popular Colleges in Jaipur" },
          ],
        },
        {
          name: "Popular Courses",
          url: "course_details/",
          details: [
            { id: 1, name: "B.A. - Bachelor of Arts" },
            { id: 2, name: "B.Sc. - Bachelor of Science" },
            { id: 3, name: "B.Com - Bachelor of Commerce" },
            { id: 4, name: "BBA - Bachelor of Business Administration" },
            { id: 5, name: "M.A. - Master of Arts" },
            { id: 6, name: "M.Sc. - Master of Science" },
            { id: 7, name: "M.Com - Master of Commerce" },
            { id: 8, name: "BCA - Bachelor of Computer Applications" },
            { id: 9, name: "B.Tech - Bachelor of Technology" },
            { id: 10, name: "MBA - Master of Business Administration" },
            { id: 11, name: "Ph.D. - Doctor of Philosophy" },
          ],
        },
        {
          name: "Popular Colleges",
          url: "college_details/",
          details: [
            { id: 1, name: "Delhi University - Delhi" },
            { id: 2, name: "St. Xavier's College - Mumbai" },
            { id: 3, name: "Jadavpur University - Kolkata" },
            { id: 4, name: "MIT - Pune" },
            { id: 5, name: "IIT Bombay - Mumbai" },
            { id: 6, name: "IIM Ahmedabad" },
            { id: 7, name: "Bangalore University - Bangalore" },
            { id: 8, name: "University of Calcutta - Kolkata" },
            { id: 9, name: "Banaras Hindu University - Varanasi" },
            { id: 10, name: "Symbiosis College - Pune" },
            { id: 11, name: "Jamia Millia Islamia - New Delhi" },
            { id: 12, name: "University of Hyderabad" },
            { id: 13, name: "Christ University - Bangalore" },
            { id: 14, name: "Amity University - Noida" },
            { id: 15, name: "Loyola College - Chennai" },
          ],
        },
        {
          name: "Our Recommended Colleges",
          url: "college_details/",
          details: [
            { id: 1, name: "Delhi University - Delhi" },
            { id: 2, name: "St. Xavier's College - Mumbai" },
            { id: 3, name: "Jadavpur University - Kolkata" },
            { id: 4, name: "MIT - Pune" },
            { id: 5, name: "IIT Bombay - Mumbai" },
            { id: 6, name: "IIM Ahmedabad" },
            { id: 7, name: "Bangalore University - Bangalore" },
            { id: 8, name: "University of Calcutta - Kolkata" },
            { id: 9, name: "Banaras Hindu University - Varanasi" },
            { id: 10, name: "Symbiosis College - Pune" },
            { id: 11, name: "Jamia Millia Islamia - New Delhi" },
            { id: 12, name: "University of Hyderabad" },
            { id: 13, name: "Christ University - Bangalore" },
            { id: 14, name: "Amity University - Noida" },
            { id: 15, name: "Loyola College - Chennai" },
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
    { label: "Blogs", url: "/blogs" },
    { label: "Testimonials", url: "/reviews" },
    { label: "Write Review", url: "/write-review" },
    { label: "Fill Form", url: "#" },
    { label: "Job Ready Courses", url: "#" },
    { label: "Scholarships", url: "#" },
    { label: "Visual Stories", url: "#" },
    { label: "Boards", url: "#" },
    { label: "Join Us", url: "#" },
    { label: "Contact Us", url: "#" },
    { label: "About Us", url: "/about" },
  ];

  const {
    toggleSearch,
    toggleShareMenu,
    isUserLoggedIn,
    isAuthModalOpen,
    setUserLoggedIn,
    handleLogOut,
    setAuthModalOpen,
  } = useAppStore();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMegaMenuOpenCollege, setIsMegaMenuOpenCollege] = useState(false);
  const [isMegaMenuOpenCourse, setIsMegaMenuOpenCourse] = useState(false);
  const [isMegaMenuOpenExam, setIsMegaMenuOpenExam] = useState(false);
  const [isNormalMenuOpenMore, setIsNormalMenuOpenMore] = useState(false);

  const [isLogin, setLogin] = useState(false);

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
        <header className="bg-[var(--active-color)]  relative  left-0 overflow-x-hidden ">
          <div className="both-side-padding !container mx-auto bg-[var(--active-color)]">
            <div className="md:flex">
              <div className={`flex  items-center   justify-between  z-30`}>
                <div className="flex items-center gap-2">
                  {/* <button
                    title="Menu"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="md:hidden"
                  >
                    {isMenuOpen ? (
                      <MdClose className="text-4xl text-white" />
                    ) : (
                      <LuMenu className="text-4xl text-white" />
                    )}
                  </button> */}

                  <Link href={"/"} className="">
                    <img
                      src={"/Logo/admission-wala-white-logo.png"}
                      className=" md:h-[5.2rem] h-[3.7rem] py-2 logo-img"
                      alt="logo"
                    />
                  </Link>
                </div>
                <div className="md:hidden flex items-center gap-2">
                  <ul className="flex gap-3 text-white">
                    {/* <li
                      title="Ctrl + K"
                      className=" flex flex-col items-center justify-center text-center"
                      onClick={toggleSearch}
                    >
                      <IoSearchSharp className="text-lg  font-bold" />
                      <span className="text-xs font-normal">Search</span>
                    </li> */}
                    <li
                      title="Ask a Question"
                      // onClick={toggleShareMenu}
                      className=" flex-col items-center justify-center text-center"
                    >
                      <TbMessage2Question className="text-lg  font-bold" />
                      <span className=" text-xs font-normal">Ask</span>
                    </li>
                    <li
                      title="Share"
                      onClick={toggleShareMenu}
                      className=" flex flex-col items-center justify-center text-center"
                    >
                      <GoShare className="text-lg  font-bold" />
                      <span className=" text-xs font-normal">Share</span>
                    </li>
                    {isUserLoggedIn ? (
                      <DropdownMenu className="md:hidden">
                      <DropdownMenuTrigger asChild>
                        <Avatar className=" size-10  cursor-pointer ">
                          <AvatarImage src="https://images.pexels.com/photos/997512/pexels-photo-997512.jpeg?auto=compress&cs=tinysrgb&w=600" />
                          <AvatarFallback className="bg-transparent border-2">
                            A
                          </AvatarFallback>
                        </Avatar>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="w-48">
                        <DropdownMenuLabel>Hello, Shivam</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuGroup>
                          <Link href={"/dashboard"}>
                            <DropdownMenuItem className=" group hover:bg-[var(--active-color)] hover:text-white cursor-pointer">
                              Dashboard
                              <DropdownMenuShortcut className={'text-[#0f0d0d86] group-hover:text-white'}>
                                Ctrl + D
                              </DropdownMenuShortcut>
                            </DropdownMenuItem>
                          </Link>
                          <Link href={"/profile"}>
                            <DropdownMenuItem className=" group hover:bg-[var(--active-color)] hover:text-white cursor-pointer">
                              Profile
                              <DropdownMenuShortcut className={'text-[#0f0d0d86] group-hover:text-white'}>
                                Ctrl + P
                              </DropdownMenuShortcut>
                            </DropdownMenuItem>
                          </Link>
                        </DropdownMenuGroup>
                        <DropdownMenuSeparator />

                        <DropdownMenuItem
                          className="text-red-600 bg-red-100 cursor-pointer hover:bg-red-600 hover:text-white hover:font-semibold"
                          onClick={handleLogOut}
                        >
                          Log out
                          <DropdownMenuShortcut>Ctrl + Q</DropdownMenuShortcut>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                    ) : (
                      <button
                        onClick={() => setAuthModalOpen(true)}
                        className="bg-white py-1 px-4 text-sm font-semibold text-[var(--active-color)] rounded-md border-2 border-white hover:bg-transparent hover:shadow-md hover:shadow-white hover:text-white transition-all duration-150 ease-in-out "
                      >
                        Login
                      </button>
                    )}
                  </ul>
                </div>
              </div>
              <div
                className={`flex-1 ${
                  isMenuOpen ? "pb-10 py-5" : "ml-[100%]  h-0"
                } overflow-hidden  transition-all duration-500 ease-in-out md:ml-0  md:py-4 md:flex  flex-col md:h-auto  md:pl-5  justify-between`}
              >
                <ul className="md:flex hidden justify-end pr-2 gap-3  text-white">
                  {badge.map((item, index) => (
                    <li key={index}>
                      <CustomBadge object={item} />
                    </li>
                  ))}
                </ul>
                <ul className="md:flex hidden flex-col md:flex-row py-3  justify-between md:items-center md:justify-end mx-2 md:mx-0 gap-4 text-lg  md:text-sm font-semibold  -mb-3 -mt-3 md:mt-0 text-white">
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

                  <li className="flex hover:underline items-center gap-1 group ">
                    {" "}
                    <Link href={"/news_updates"}>News & Updates</Link>
                  </li>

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

                  {isUserLoggedIn ? (
                    <DropdownMenu className="hidden md:block">
                      <DropdownMenuTrigger asChild>
                        <Avatar className=" size-8 hidden md:block cursor-pointer ">
                          <AvatarImage src="https://images.pexels.com/photos/997512/pexels-photo-997512.jpeg?auto=compress&cs=tinysrgb&w=600" />
                          <AvatarFallback className="bg-transparent border-2">
                            A
                          </AvatarFallback>
                        </Avatar>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="w-48">
                        <DropdownMenuLabel>Hello, Shivam</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuGroup>
                          <Link href={"/dashboard"}>
                            <DropdownMenuItem className=" group hover:bg-[var(--active-color)] hover:text-white cursor-pointer">
                              Dashboard
                              <DropdownMenuShortcut className={'text-[#0f0d0d86] group-hover:text-white'}>
                                Ctrl + D
                              </DropdownMenuShortcut>
                            </DropdownMenuItem>
                          </Link>
                          <Link href={"/profile"}>
                            <DropdownMenuItem className=" group hover:bg-[var(--active-color)] hover:text-white cursor-pointer">
                              Profile
                              <DropdownMenuShortcut className={'text-[#0f0d0d86] group-hover:text-white'}>
                                Ctrl + P
                              </DropdownMenuShortcut>
                            </DropdownMenuItem>
                          </Link>
                        </DropdownMenuGroup>
                        <DropdownMenuSeparator />

                        <DropdownMenuItem
                          className="text-red-600 bg-red-100 cursor-pointer hover:bg-red-600 hover:text-white hover:font-semibold"
                          onClick={handleLogOut}
                        >
                          Log out
                          <DropdownMenuShortcut>Ctrl + Q</DropdownMenuShortcut>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  ) : (
                    <button
                      onClick={() => setAuthModalOpen(true)}
                      className="bg-white py-1 px-4 text-sm font-semibold text-[var(--active-color)] rounded-md border-2 border-white hover:bg-transparent hover:shadow-md hover:shadow-white hover:text-white transition-all duration-150 ease-in-out "
                    >
                      Login
                    </button>
                  )}

                  <li
                    title="Ask a Question"
                    // onClick={toggleShareMenu}
                    className=" md:flex hidden flex-col items-center justify-center text-center"
                  >
                    <TbMessage2Question className="text-lg  font-bold" />
                    <span className=" text-xs font-normal">Ask</span>
                  </li>
                  <li
                    title="search click or 'Ctrl + K'"
                    className=" md:flex flex-col hidden items-center justify-center text-center"
                    onClick={toggleSearch}
                  >
                    <IoSearchSharp className="text-lg  font-bold" />
                    <span className="text-xs font-normal">Search</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          {/* <div className="h-[1px] hidden md:block bg-[white] absolute top-[50%] md:left-[35.2dvw] lg:left-[30.5dvw] xl:left-[25.4dvw] 2xl:left-[22.1dvw]  w-full "></div> */}

          {isMegaMenuOpenCourse && (
            <MegaDropDown
              object={colleges}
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
              object={colleges}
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

      <div className="fixed md:hidden  bottom-0 left-0 z-50 w-full max-w-[100dvw] rounded-t-lg h-14 bg-[var(--footer-bg-color)] border-t border-white text-white">
        <div className="grid h-full max-w-lg grid-cols-5 mx-auto font-medium">
          <Link
            href={"/"}
            className={`inline-flex flex-col ${
              isActiveRoute("/") &&
              " bg-[var(--active-bottom-color)] rounded-t-lg"
            } items-center justify-center px-5`}
          >
            <FiHome className="text-xl" />
            <span className="text-sm pt-1">Home</span>
          </Link>
          <Link
            href={"/colleges"}
            className={`inline-flex flex-col ${
              isActiveRoute("/colleges") &&
              " bg-[var(--active-bottom-color)] rounded-t-lg"
            } items-center justify-center px-5`}
          >
            <RiGraduationCapLine className="text-xl" />
            <span className="text-sm pt-1">Colleges</span>
          </Link>
          <button
            type="button"
            onClick={toggleSearch}
            className="inline-flex flex-col items-center justify-center px-5"
          >
            <FiSearch className="text-xl" />
            <span className="text-sm pt-1">Search</span>
          </button>
          <Link
            href={"/news_updates"}
            className={`inline-flex flex-col ${
              isActiveRoute("/updates") &&
              " bg-[var(--active-bottom-color)] rounded-t-lg"
            } items-center justify-center px-5`}
          >
            <RxUpdate className="text-xl" />
            <span className="text-sm pt-1">Updates</span>
          </Link>

          {/* More Menu with Dropdown */}
          <CdropdownMenu>
            <CdropdownMenuTrigger className="outline-none" asChild>
              <button
                type="button"
                className="inline-flex flex-col items-center justify-center px-5"
              >
                <CgMoreO className="text-xl" />
                <span className="text-sm pt-1">More</span>
              </button>
            </CdropdownMenuTrigger>
            <CdropdownMenuContent className="min-w-[16rem]  max-h-[calc(90dvh)] overflow-y-auto p-2">
              <Accordion type="multiple" className="w-full">
                {/* Colleges Section */}
                <AccordionItem value="colleges" className="border-b-0">
                  <AccordionTrigger className="px-2 h-8 text-sm font-medium rounded-md data-[state=open]:bg-[var(--active-color)] data-[state=open]:text-white">
                    Colleges
                  </AccordionTrigger>
                  <AccordionContent className="border-b-0 bg-slate-100">
                    <MenuAccordion data={colleges} />
                  </AccordionContent>
                </AccordionItem>

                {/* Courses Section */}
                <AccordionItem value="courses" className="border-b-0">
                  <AccordionTrigger className="px-2 h-8 text-sm font-medium rounded-md data-[state=open]:bg-[var(--active-color)] data-[state=open]:text-white">
                    Courses
                  </AccordionTrigger>
                  <AccordionContent className="border-b-0 bg-slate-100">
                    <MenuAccordion data={colleges} />
                  </AccordionContent>
                </AccordionItem>

                {/* Exams Section */}
                <AccordionItem value="exams" className="border-b-0 ">
                  <AccordionTrigger className="px-2 h-8 text-sm font-medium rounded-md data-[state=open]:bg-[var(--active-color)] data-[state=open]:text-white">
                    Exams
                  </AccordionTrigger>
                  <AccordionContent className="border-b-0  bg-slate-100">
                    <MenuAccordion data={colleges} />
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              {/* Accordion with "multiple" type - Allows multiple sections to be open */}
              {moreMenuItems.map((item, index) => (
                <Link
                  key={index}
                  href={item.url}
                  className="hover:underline cursor-pointer"
                >
                  <CdropdownMenuItem className="cursor-pointer">
                    {item.label}
                  </CdropdownMenuItem>
                </Link>
              ))}
            </CdropdownMenuContent>
          </CdropdownMenu>
        </div>
      </div>
    </>
  );
};

export default Navbar;
