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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/custom-dropdown-menu";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { usePathname } from "next/navigation";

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
                        <DropdownMenuItem className="cursor-pointer py-1 my-1 bg-white capitalize">
                          {detail.name}
                        </DropdownMenuItem>
                      </Link>
                    ))}
                    <Link
                      href={`/${checkUrl(sub.url)}`}
                      className="hover:underline cursor-pointer "
                    >
                      <DropdownMenuItem className="cursor-pointer text-center py-1 my-1 bg-slate-300 capitalize">
                        View All
                      </DropdownMenuItem>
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
            { id: 1, name: "JEE MAIN" },
            { id: 2, name: "JEE ADVANCE" },
            { id: 3, name: "WBJEE" },
            { id: 4, name: "MHTCET" },
            { id: 5, name: "COMED-K" },
            { id: 6, name: "OJEE" },
            { id: 7, name: "BCECE" },
            { id: 8, name: "CUET" },
            { id: 9, name: "PERACET" },
            { id: 10, name: "GATE" },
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
            // { id: 8, name: "SAAT 2025" },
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
            { id: 9, name: "Popular College in Punjab" },
            { id: 10, name: "Popular College in Haryana" },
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
            { id: 1, name: "BIT's- Pilani" },
            { id: 2, name: "VIT University- Vellore" },
            { id: 3, name: "MAHE- Manipal" },
            { id: 4, name: "SRM University- Chennai" },
            { id: 5, name: "Bharati Vidyapeeth- Pune" },
            { id: 6, name: "Amrita Vishwa Vidyapeetham- Coimbatore" },
            { id: 7, name: "KIIT- Bhubaneshwar" },
            { id: 8, name: "PES University- Bangalore" },
            { id: 9, name: "Narsee Monjee- Mumbai" },
            { id: 10, name: "LNMIIT- Jaipur" },
            { id: 11, name: "Ramaiah Institute- Bangalore" },
            { id: 12, name: "BIT- Mesra, Patna, Jaipur" },
            { id: 13, name: "ITER(SOA)- Bhubanershwar" },
            // { id: 14, name: "Jaypee- Noida" },
            { id: 15, name: "IEM- Kolkata" },
            { id: 16, name: "MAIT- Delhi" },
            { id: 17, name: "MSIT- Delhi" },
            { id: 18, name: "RV College- Bangalore" },
            { id: 19, name: "DTU- Delhi" },
            // { id: 20, name: "NSUT- Delhi" },
          ],
        },
        {
          name: "Our Recommended Colleges",
          url: "college_details/",
          details: [
            { id: 1, name: "BIT's- Pilani" },
            { id: 2, name: "VIT University- Vellore" },
            { id: 3, name: "MAHE- Manipal" },
            { id: 4, name: "SRM University- Chennai" },
            { id: 5, name: "Bharati Vidyapeeth- Pune" },
            { id: 6, name: "Amrita Vishwa Vidyapeetham- Coimbatore" },
            { id: 7, name: "GL Bajaj- Gr Noida" },
            { id: 8, name: "Haldia Institute- Haldia" },
            { id: 9, name: "Techno India Main- Salt Lake" },
            { id: 10, name: "Shiv Nadar University, Gr. Noida" },
            // { id: 11, name: "Thapar Institute- Punjab" },
            // { id: 12, name: "JSS- Noida" },
            { id: 13, name: "BMS College- Bangalore" },
            // { id: 14, name: "PICT- Pune" },
            { id: 15, name: "Galgotias College- Gr Noida" },
            { id: 16, name: "Heritage Institute- Kolkata" },
            { id: 17, name: "A.K. Garg- Ghaziabad" },
            { id: 18, name: "SMVIT- Bangalore" },
            { id: 19, name: "GNIOT- Gr Noida" },
            { id: 20, name: "MIT- Pune" },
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
            { id: 1, name: "NEET-UG" },
            { id: 2, name: "NEET-PG" },
            { id: 3, name: "AIAPGET" },
            { id: 4, name: "AIIMS PG" },
            { id: 5, name: "NExT" },
            { id: 6, name: "FMGE" },
            { id: 7, name: "INI CET" },
            { id: 8, name: "AIIMS (Paramedical)" },
            { id: 9, name: "CUET (Paramedical)" },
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
            { id: 3, name: "Popular College in Uttarakhand" },
            { id: 4, name: "Popular College in Karnataka" },
            { id: 5, name: "Popular College in Chhattisgarh" },
            { id: 6, name: "Popular College in Telangana" },
            { id: 7, name: "Popular College in Rajasthan" },
            { id: 8, name: "Popular College in Punjab" },
            { id: 9, name: "Popular College in Haryana" },
          ],
        },
        {
          name: "Popular Courses",
          url: "course_details/",
          details: [
            {
              id: 1,
              name: "MBBS- Bachelor of Medicine and Bachelor of Surgery",
            },
            { id: 2, name: "BDS- Bachelor of Dental Surgery" },
            { id: 3, name: "BAMS- Bachelor of Ayurvedic Medicine and Surgery" },
            {
              id: 4,
              name: "BHMS- Bachelor of Homeopathic Medicine and Surgery",
            },
            { id: 5, name: "BUMS- Bachelor of Unani Medicine and Surgery" },
            { id: 6, name: "BSMS- Bachelor of Siddha Medicine and Surgery" },
            {
              id: 7,
              name: "BVSc & AH- Bachelor of Veterinary Science & Animal Husbandry",
            },
            { id: 8, name: "Paramedical Courses" },
            { id: 9, name: "MD- Doctor of Medicine" },
            { id: 10, name: "MS- Master of Surgery" },
            { id: 11, name: "MDS- Master of Dental Surgery" },
          ],
        },
        {
          name: "Popular Colleges",
          url: "college_details/",
          details: [
            { id: 1, name: "AIIMS" },
            { id: 2, name: "JIPMER" },
            { id: 3, name: "B.J. Medical College- Ahmedabad" },
            { id: 4, name: "S.M.S. Medical College- Jaipur" },
            { id: 5, name: "Institute of Medical Sciences, BHU- Varanasi" },
            { id: 6, name: "King George's Medical College- Lucknow" },
            { id: 7, name: "Medical College- Kolkata" },
            { id: 8, name: "SETH G.S. Medical College- Mumbai" },
            { id: 9, name: "Dr. B.S.A. Medical College- Delhi" },
            { id: 10, name: "Kasturba Medical College- Manipal" },
            { id: 11, name: "JSS Medical College- Mysuru" },
            { id: 12, name: "Jawahar Lal Nehru Medical College- Belagavi" },
            {
              id: 13,
              name: "Institute of Med. Sc. and SUM Hospital- Bhubaneswar",
            },
            { id: 14, name: "Kalinga Inst. of Medical Science- Bhubaneswar" },
            { id: 15, name: "Bharati Vidyapeeth DU Medical College- Pune" },
            { id: 16, name: "Dr. DY Patil Medical College- Navi Mumbai" },
            {
              id: 17,
              name: "School of Medical Sc, Research & Sharda Hosp.- Gr. Noida",
            },
            { id: 18, name: "Manipal Tata Medical College- Jamshedpur" },
            { id: 19, name: "MS Ramaiah Medical College- Bengaluru" },
            {
              id: 20,
              name: "Hamdard Inst. of Med Sciences and Research- New Delhi",
            },
            { id: 21, name: "Symbiosis Medical College for Women- Pune" },
            {
              id: 22,
              name: "GITAM Institute of Med. Sc. and Res.- Visakhapatnam",
            },
          ],
        },
        {
          name: "Our Recommended Colleges",
          url: "college_details/",
          details: [
            { id: 1, name: "Katihar Medical College- Katihar" },
            { id: 2, name: "Mata Gujri Memorial Medical College, Kishanganj" },
            {
              id: 3,
              name: "ICARE Inst. of Medical Science & Research- Midanpore",
            },
            { id: 4, name: "IQ City Medical College Hospital- Burdwan" },
            { id: 5, name: "Rajshree Medical Research Institute- Bareilly" },
            {
              id: 6,
              name: "Rohilkhand Medical College and Hospital- Bareilly",
            },
            {
              id: 7,
              name: "RIMS: Rajendra Institute of Medical Sciences- Ranchi",
            },
            { id: 8, name: "Heritage Medical College, Varanasi" },
            { id: 9, name: "Hind Institute of Medical Science, Barabanki" },
            {
              id: 10,
              name: "Shri Shankaracharya Institute of Medical Science- Bhilai",
            },
            { id: 11, name: "Raipur Institute of Medical Sciences- Raipur" },
            { id: 12, name: "Dr. B.R. Ambedkar Medical College- Bangalore" },
            { id: 13, name: "BGS Medical College & Hospital- Bangalore" },
            {
              id: 14,
              name: "East Point College of Med. Sci. & Research Center, Bangalore",
            },
            {
              id: 15,
              name: "Lord Buddha Koshi Medical College & Hospital- Saharsa",
            },
            {
              id: 16,
              name: "Himalayan Institute of Medical Sciences- Dehradun",
            },
            {
              id: 17,
              name: "Shri Guru Ram Rai Inst. of Medical & Health Sci.- Dehradun",
            },
            {
              id: 18,
              name: "Shri Balaji Institute of Medical Sciences- Raipur",
            },
            { id: 19, name: "Narayan Medical College & Hospital- Sasaram" },
            { id: 20, name: "Madhubani Medical College- Madhubani" },
            {
              id: 21,
              name: "Apollo Inst. Of Medical Sciences & Research- Hyderabad",
            },
            { id: 22, name: "MediCiti Institute of Medical Sciences- Ghanpur" },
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
            { id: 8, name: "NMAT" },
            { id: 9, name: "NPAT" },
            { id: 10, name: "UGAT" },
          ],
        },
        {
          name: "Other Exams",
          url: "exam_details/",
          details: [
            { id: 11, name: "SRMJEEM" },
            { id: 12, name: "KITEEE" },
            { id: 13, name: "BUMAT" },
            { id: 14, name: "B-MAT" },
            { id: 15, name: "SNAP" },
            { id: 16, name: "MAH-BBA-CET" },
            { id: 17, name: "MAH-MBA-CET" },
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
            { id: 9, name: "Popular College in Punjab" },
            { id: 10, name: "Popular College in Haryana" },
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
          details:  [
            { id: 1, name: "IIM - Ahmedabad, Bangalore, Kolkata, Lucknow, etc." },
            { id: 2, name: "Jamia Millia Islamia - New Delhi" },
            { id: 3, name: "Birla Inst. of Management Technology - Greater Noida" },
            { id: 4, name: "Narsee Monjee Inst. of Management Studies - Mumbai" },
            { id: 5, name: "Symbiosis Inst. of Business Management - Pune" },
            { id: 6, name: "Amrita Vishwa Vidyapeetham - Coimbatore" },
            { id: 7, name: "Institute of Management Technology - Ghaziabad" },
            { id: 8, name: "Banaras Hindu University - Varanasi" },
            { id: 9, name: "Siksha 'O' Anusandhan - Bhubaneswar" },
            { id: 10, name: "Guru Gobind Singh Indraprastha University - Delhi" },
            { id: 11, name: "KIIT School of Management - Bhubaneswar" },
            { id: 12, name: "Aligarh Muslim University - Aligarh" },
            { id: 13, name: "MIT School of Management - Pune" },
            { id: 14, name: "Institute of Management Studies - Ghaziabad" },
            { id: 15, name: "Shiv Nadar University - Greater Noida" },
            { id: 16, name: "XLRI: Xavier School of Management - Jamshedpur" },
            { id: 17, name: "MICA: Mudra Institute of Communications - Ahmedabad" },
            { id: 18, name: "Anna University - Chennai" },
            { id: 19, name: "K.J. Somaiya Inst. of Mgmt. Studies and Research - Mumbai" },
          ],
        },
        {
          name: "Our Recommended Colleges",
          url: "college_details/",
          details: [
            { id: 1, name: "I Business Institute - Greater Noida" },
            { id: 2, name: "Pune Institute of Business Management - Pune" },
            { id: 3, name: "International School of Management Studies - Pune" },
            { id: 4, name: "Ramachandran International Institute of Management - Pune" },
            { id: 5, name: "New Delhi Institute of Management - Delhi" },
            { id: 6, name: "Fortune Institute of International Business - Delhi" },
            { id: 7, name: "Doon Business School - Delhi" },
            { id: 8, name: "IILM University - Gurugram, Greater Noida" },
            { id: 9, name: "GIMS: GNIOT Institute of Management Studies - Greater Noida" },
            { id: 10, name: "SGBS: Sparsh Global Business School - Greater Noida" },
            { id: 11, name: "IBMR Business School - Gurgaon" },
            { id: 12, name: "ITM Business School - Navi Mumbai" },
            { id: 13, name: "Alliance School of Business - Bangalore" },
            { id: 14, name: "Kirloskar Institute of Management - Pune" },
            { id: 15, name: "IIEBM - Pune" },
            { id: 16, name: "GIBS Business School - Bangalore" },
            { id: 17, name: "ISME School of Management and Entrepreneurship - Mumbai" },
            { id: 18, name: "ISBR Business School - Bangalore" },
            { id: 19, name: "Universal Business School - Mumbai" },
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
            { id: 303, name: "CLAT" },
            { id: 304, name: "LSAT" },
            { id: 305, name: "AILET" },
            { id: 306, name: "SLAT" },
            { id: 307, name: "DU LLB" },
          ],
        },
        {
          name: "University Exams",
          url: "exam_details/",
          details: [
            { id: 308, name: "National Law School of India University" },
            { id: 309, name: "NALSAR University of Law" },
            { id: 310, name: "National Law University, Delhi" },
          ],
        },
        {
          name: "Popular Location",
          url: "colleges?city_id=",
          details: [
            { id: 311, name: "Delhi" },
            { id: 312, name: "Bangalore" },
            { id: 313, name: "Hyderabad" },
            { id: 314, name: "Mumbai" },
            { id: 315, name: "Chennai" },
          ],
        },
        {
          name: "Popular Courses",
          url: "course_details/",
          details: [
            { id: 316, name: "BA LLB" },
            { id: 317, name: "LLB" },
            { id: 318, name: "LLM" },
            { id: 319, name: "Corporate Law" },
            { id: 320, name: "Criminal Law" },
          ],
        },
        {
          name: "Popular Colleges",
          url: "college_details/",
          details: [
            { id: 321, name: "NLU Delhi" },
            { id: 322, name: "NALSAR University of Law" },
            { id: 323, name: "National Law School of India University" },
            { id: 324, name: "GNLU Gandhinagar" },
            { id: 325, name: "National Law University, Jodhpur" },
            { id: 326, name: "WBNUJS Kolkata" },
            { id: 327, name: "Symbiosis Law School" },
            { id: 328, name: "ILS Law College" },
            { id: 329, name: "Jindal Global Law School" },
            { id: 330, name: "Amity Law School" },
            { id: 331, name: "Faculty of Law, DU" },
            { id: 332, name: "Indian Institute of Law" },
          ],
        },
        {
          name: "Our Recommended Colleges",
          url: "college_details/",
          details: [
            { id: 333, name: "NLU Delhi" },
            { id: 334, name: "NALSAR University of Law" },
            { id: 335, name: "National Law School of India University" },
            { id: 336, name: "GNLU Gandhinagar" },
            { id: 337, name: "National Law University, Jodhpur" },
            { id: 338, name: "WBNUJS Kolkata" },
            { id: 339, name: "Symbiosis Law School" },
            { id: 340, name: "ILS Law College" },
            { id: 341, name: "Jindal Global Law School" },
            { id: 342, name: "Amity Law School" },
            { id: 343, name: "Faculty of Law, DU" },
            { id: 344, name: "Indian Institute of Law" },
            { id: 345, name: "Rajiv Gandhi National University of Law" },
            { id: 346, name: "Dr. Ram Manohar Lohiya National Law University" },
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
    { label: "Write Review", url: "#" },
    { label: "Fill Form", url: "#" },
    { label: "Job Ready Courses", url: "#" },
    { label: "Scholarships", url: "#" },
    { label: "Visual Stories", url: "#" },
    { label: "Boards", url: "#" },
    { label: "Join Us", url: "#" },
    { label: "Contact Us", url: "#" },
    { label: "About Us", url: "#" },
  ];

  const { toggleSearch, toggleShareMenu } = useAppStore();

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
              <div
                className={`flex  ${
                  isMenuOpen ? "border-b" : ""
                }  items-center   justify-between  z-30`}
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

                  <Link href={"/"} className="">
                    <img
                      src={"/Logo/admission-wala-white-logo.png"}
                      className=" md:h-[5.2rem] h-[3.7rem] py-2 logo-img"
                      alt="logo"
                    />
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
                <ul className="md:flex hidden justify-end pr-2 gap-3  text-white">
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

                  <li className="flex items-center gap-1 group "> <Link href={'/news&updates'}>Updates</Link></li>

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
            href={"/news&updates"}
            className={`inline-flex flex-col ${
              isActiveRoute("/updates") &&
              " bg-[var(--active-bottom-color)] rounded-t-lg"
            } items-center justify-center px-5`}
          >
            <RxUpdate className="text-xl" />
            <span className="text-sm pt-1">Updates</span>
          </Link>

          {/* More Menu with Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger className="outline-none" asChild>
              <button
                type="button"
                className="inline-flex flex-col items-center justify-center px-5"
              >
                <CgMoreO className="text-xl" />
                <span className="text-sm pt-1">More</span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="min-w-[16rem]  max-h-[calc(90dvh)] overflow-y-auto p-2">
              <Accordion type="multiple" className="w-full">
                {/* Colleges Section */}
                <AccordionItem value="colleges" className="border-b-0">
                  <AccordionTrigger className="px-2 h-8 text-sm font-medium rounded-md data-[state=open]:bg-[var(--active-color)] data-[state=open]:text-white">
                    Colleges
                  </AccordionTrigger>
                  <AccordionContent className="border-b-0 bg-slate-100">
                    <MenuAccordion data={colleges} />;
                  </AccordionContent>
                </AccordionItem>

                {/* Courses Section */}
                <AccordionItem value="courses" className="border-b-0">
                  <AccordionTrigger className="px-2 h-8 text-sm font-medium rounded-md data-[state=open]:bg-[var(--active-color)] data-[state=open]:text-white">
                    Courses
                  </AccordionTrigger>
                  <AccordionContent className="border-b-0 bg-slate-100">
                    <MenuAccordion data={colleges} />;
                  </AccordionContent>
                </AccordionItem>

                {/* Exams Section */}
                <AccordionItem value="exams" className="border-b-0 ">
                  <AccordionTrigger className="px-2 h-8 text-sm font-medium rounded-md data-[state=open]:bg-[var(--active-color)] data-[state=open]:text-white">
                    Exams
                  </AccordionTrigger>
                  <AccordionContent className="border-b-0  bg-slate-100">
                    <MenuAccordion data={colleges} />;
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
                  <DropdownMenuItem className="cursor-pointer">
                    {item.label}
                  </DropdownMenuItem>
                </Link>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </>
  );
};

export default Navbar;
