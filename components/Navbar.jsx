"use client";
import "@/app/CustomCss/dropdown.css";
import useAppStore from "@/Store/useAppStore";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { IoSearchSharp } from "react-icons/io5";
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

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import { LuCircleUser } from "react-icons/lu";
import { TbMessage2Question } from "react-icons/tb";

const colleges = [
  {
    name: "Engineering",
    subCategory: [
      {
        name: "Popular Exams",
        url: "/exam_details/",

        details: [
          { id: 1, name: "JEE Main/Advance" },
          { id: 2, name: "WBJEE" },
          { id: 3, name: "MHTCET" },
          { id: 4, name: "COMED-K" },
          { id: 5, name: "BCECE" },
          { id: 6, name: "CUET" },
          { id: 7, name: "GATE" }
        ],
      },
      {
        name: "University Exams",
        url: "/exam_details/",

        details: [
          { id: 1, name: "VITEEE 2025" },
          { id: 2, name: "BITSAT 2025" },
          { id: 3, name: "MANIPAL 2025" },
          { id: 4, name: "SRMJEE 2025" },
          { id: 5, name: "AEEE 2025" },
          { id: 6, name: "BVP CET 2025" },
          { id: 7, name: "KIITEE 2025" },
          // { id: 8, name: "SAAT 2025" }
        ],
      },
      {
        name: "Popular Location",
        url: "/colleges?city_id=",
        details: [
          { id: 1, name: "Popular College in Bangalore" },
          { id: 2, name: "Popular College in Delhi NCR" },
          { id: 3, name: "Popular College in Kolkata" },
          { id: 4, name: "Popular College in Pune" },
          { id: 5, name: "Popular College in Bhubaneshwar" },
          { id: 6, name: "Popular College in Chennai" },
          { id: 7, name: "Popular College in Punjab" },
          { id: 8, name: "Popular College in Haryana" }
        ],
      },
      {
        name: "Popular Courses",
        url: "/course_details/",
        details: [
          { id: 1, name: "B.Tech/ B.E." },
          { id: 2, name: "M.Tech/ M.E." },
          { id: 3, name: "Diploma Engineering" },
          { id: 4, name: "B.Tech/ B.E. + M.Tech/ M.E." },
          { id: 5, name: "B.Tech/ B.E. + MBA" },
          { id: 6, name: "B.Tech Lateral Entry" }
        ],
      },
      {
        name: "Popular Colleges",
        url: "/college_details/",
        details: [
          { id: 1, name: "BITS - Pilani" },
          { id: 2, name: "VIT - Vellore" },
          { id: 3, name: "MAHE - Manipal" },
          { id: 4, name: "SRM - Chennai" },
          { id: 5, name: "BVP - Pune" },
          { id: 6, name: "Amrita University - Coimbatore" },
          { id: 7, name: "KIIT - Bhubaneshwar" },
          { id: 8, name: "PES University - Bangalore" },
          { id: 9, name: "NMIMS - Mumbai" },
          { id: 10, name: "LNMIIT - Jaipur" },
          { id: 11, name: "RIT - Bangalore" },
          { id: 12, name: "ITER (SOA) - Bhubaneswar" },
          { id: 13, name: "MAIT - Delhi" },
          { id: 14, name: "MSIT - Delhi" },
          { id: 15, name: "RVCOE - Bangalore" },
          { id: 16, name: "DTU - Delhi" }
        ],
      },
      {
        name: "Our Recommended Colleges",
        url: "/college_details/",
        details:[
          { id: 1, name: "GLBITM - Gr Noida" },
          { id: 2, name: "IEM - Kolkata" },
          { id: 3, name: "HIT - Haldia" },
          { id: 4, name: "Techno India Main - Salt Lake" },
          { id: 5, name: "Shiv Nadar University, Gr. Noida" },
          { id: 6, name: "Thapar Institute - Punjab" },
          { id: 7, name: "JSSATE - Noida" },
          { id: 8, name: "BMSCE - Bangalore" },
          { id: 9, name: "PICT - Pune" },
          { id: 10, name: "GCET - Gr Noida" },
          { id: 11, name: "HIT - Kolkata" },
          { id: 12, name: "AKGEC - Ghaziabad" },
          { id: 13, name: "SMVIT - Bangalore" },
          { id: 14, name: "GNIT - Gr. Noida" },
          { id: 15, name: "MIT Group - Pune" },
          { id: 16, name: "JIIT - Noida" }
        ],
      },
    ],
  },
  {
    name: "Medical",
    subCategory: [
      {
        name: "Popular Exams",
        url: "/exam_details/",
        details:  [
          { id: 1, name: "NEET- UG" },
          { id: 2, name: "NEET- PG" },
          { id: 3, name: "AIAPGET" },
          { id: 4, name: "NExT" },
          { id: 5, name: "FMGE" },
          { id: 6, name: "INI CET" },
          { id: 7, name: "AIIMS" },
          { id: 8, name: "CUET" }
        ],
      },
      {
        name: "University Exams",
        url: "/exam_details/",
        details:[
          { id: 1, name: "KEAM" },
          { id: 2, name: "BCECE" },
          { id: 3, name: "DCECE" },
          { id: 4, name: "JK-CET" }
        ]
      },
      {
        name: "Popular Location",
        url: "/colleges?city_id=",
        details:[
          { id: 1, name: "Popular College in Bihar" },
          { id: 2, name: "Popular College in Uttar Pradesh" },
          { id: 3, name: "Popular College in Uttrakhand" },
          { id: 4, name: "Popular College in Karnataka" },
          { id: 5, name: "Popular College in Chhattisgarh" },
          { id: 6, name: "Popular College in Telangana" },
          { id: 7, name: "Popular College in Punjab" },
          { id: 8, name: "Popular College in Haryana" }
        ]
      },
      {
        name: "Popular Courses",
        url: "/course_details/",
        details: [
          { id: 1, name: "M.B.B.S." },
          { id: 2, name: "B.D.S." },
          { id: 3, name: "B.A.M.S." },
          { id: 4, name: "B.H.M.S." },
          { id: 5, name: "B.U.M.S." },
          { id: 6, name: "B.S.M.S." },
          { id: 7, name: "B.V.Sc. & A.H." },
          { id: 8, name: "M.D." },
          { id: 9, name: "M.S." },
          { id: 10, name: "M.D.S." }
        ],
      },
      {
        name: "Popular Colleges",
        url: "/college_details/",
        details:[
          { id: 1, name: "AIIMS" },
          { id: 2, name: "JIPMER" },
          { id: 3, name: "BJMC, Ahmedabad" },
          { id: 4, name: "S.M.S. Medical College - Jaipur" },
          { id: 5, name: "IMS, BHU - Varanasi" },
          { id: 6, name: "KGMC - Lucknow" },
          { id: 7, name: "Medical College - Kolkata" },
          { id: 8, name: "SETH GS Medical College - Mumbai" },
          { id: 9, name: "BSAMCH - Delhi" },
          { id: 10, name: "KMC - Manipal" },
          { id: 11, name: "JSS Medical College - Mysuru" },
          { id: 12, name: "IMS & SUM Hospital - Bhubaneswar" },
          { id: 13, name: "KIMS - Bhubaneswar" },
          { id: 14, name: "BVMC - Pune" },
          { id: 15, name: "DY Patil SOM - Navi Mumbai" },
          { id: 16, name: "SMSR, Sharda University - Gr. Noida" }
        ],
      },
      {
        name: "Our Recommended Colleges",
        url: "/college_details/",
        details:[
          { id: 1, name: "KMC - Katihar" },
          { id: 2, name: "MGM, Kishanganj" },
          { id: 3, name: "IIMSAR - Midnapore" },
          { id: 4, name: "IQ City Medical - Burdwan" },
          { id: 5, name: "RMRI - Bareilly" },
          { id: 6, name: "RMCH - Bareilly" },
          { id: 7, name: "HIMS, Varanasi" },
          { id: 8, name: "HIMSBAR, Barabanki" },
          { id: 9, name: "MSRMC - Bengaluru" },
          { id: 10, name: "RIMS - Raipur" },
          { id: 11, name: "BRAMC - Bangalore" },
          { id: 12, name: "BGSMCH - Bangalore" },
          { id: 13, name: "EPCMS, Bangalore" },
          { id: 14, name: "LBKMCH - Saharsa" },
          { id: 15, name: "HIMS - Dehradun" },
          { id: 16, name: "NMCH - Sasaram" }
        ],
      },
    ],
  },
  {
    name: "Management",
    subCategory: [
      {
        name: "Popular Exams",
        url: "/exam_details/",
        details:[
          { id: 1, name: "CMAT" },
          { id: 2, name: "CAT" },
          { id: 3, name: "XAT" },
          { id: 4, name: "MAT" },
          { id: 5, name: "GMAT" },
          { id: 6, name: "ATMA" },
          { id: 7, name: "IBSAT" }
        ]
      },
      {
        name: "Other Exams",
        url: "/exam_details/",
        details: [
          { id: 1, name: "SRMJEEM" },
          { id: 2, name: "KITEEE" },
          { id: 3, name: "BUMAT/B-MAT" },
          { id: 4, name: "SNAP" },
          { id: 5, name: "MAH-BBA/MBA-CET" },
          { id: 6, name: "NMAT/NPAT" }
        ]
      },
      {
        name: "Popular Location",
        url: "/colleges?city_id=",
        details: [
          { id: 1, name: "Popular College in Bangalore" },
          { id: 2, name: "Popular College in Delhi NCR" },
          { id: 3, name: "Popular College in Kolkata" },
          { id: 4, name: "Popular College in Pune" },
          { id: 5, name: "Popular College in Bhubaneshwar" },
          { id: 6, name: "Popular College in Chennai" },
          { id: 7, name: "Popular College in Jaipur" }
        ],
      },
      {
        name: "Popular Courses",
        url: "/course_details/",
        details: [
          { id: 1, name: "B.B.A" },
          { id: 2, name: "B.B.M." },
          { id: 3, name: "M.B.A." },
          { id: 4, name: "P.G.D.M." },
          { id: 5, name: "Executive M.B.A." },
          { id: 6, name: "M.M.S." },
          { id: 7, name: "B.B.A. + M.B.A." }
        ],
      },
      {
        name: "Popular Colleges",
        url: "/college_details/",
        details:  [
          { id: 1, name: "IIM" },
          { id: 2, name: "NMIMS - Mumbai" },
          { id: 3, name: "SIBM - Pune" },
          { id: 4, name: "Amrita University - Coimbatore" },
          { id: 5, name: "IMT - Ghaziabad" },
          { id: 6, name: "BHU - Varanasi" },
          { id: 7, name: "IPU - Delhi" },
          { id: 8, name: "KIIT (KSOM) - Bhubaneswar" },
          { id: 9, name: "AMU - Aligarh" },
          { id: 10, name: "MITSOM - Pune" },
          { id: 11, name: "IMS - Ghaziabad" },
          { id: 12, name: "Shiv Nadar - Gr. Noida" },
          { id: 13, name: "XLRI - Jamshedpur" },
          { id: 14, name: "MICA - Ahmedabad" },
          { id: 15, name: "BIMTECH - Gr. Noida" },
          { id: 16, name: "KJSIM - Mumbai" }
        ],
      },
      {
        name: "Our Recommended Colleges",
        url: "/college_details/",
        details:[
          { id: 1, name: "IBI - Gr. Noida" },
          { id: 2, name: "PIBM - Pune" },
          { id: 3, name: "ISMS - Pune" },
          { id: 4, name: "RIIM - Pune" },
          { id: 5, name: "NDIM - New Delhi" },
          { id: 6, name: "FIIB - New Delhi" },
          { id: 7, name: "Doon Business School - Delhi" },
          { id: 8, name: "IILM University - Gurugram" },
          { id: 9, name: "GIMS - Gr. Noida" },
          { id: 10, name: "SGBS - Gr. Noida" },
          { id: 11, name: "SOA - Bhubaneswar" },
          { id: 12, name: "ITM - Navi Mumbai" },
          { id: 13, name: "Alliance University - Bangalore" },
          { id: 14, name: "KIM - Pune" },
          { id: 15, name: "GIBS - Bangalore" },
          { id: 16, name: "ISME - Mumbai" }
        ],
      },
    ],
  },
  {
    name: "Law",
    subCategory: [
      {
        name: "Popular Exams",
        url: "/exam_details/",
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
        url: "/exam_details/",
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
        url: "/colleges?city_id=",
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
        url: "/course_details/",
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
        url: "/college_details/",
        details: [
          { id: 1, name: "JMI - New Delhi" },
          { id: 2, name: "SLS - Pune" },
          { id: 3, name: "RMLNLU - Lucknow" },
          { id: 4, name: "IPU - New Delhi" },
          { id: 5, name: "AMU - Aligarh" },
          { id: 6, name: "NLIU - Bhopal" },
          { id: 7, name: "Christ University - Bengaluru" },
          { id: 8, name: "BHU - Varanasi" },
          { id: 9, name: "NLUO - Cuttack" },
          { id: 10, name: "NUSRL - Ranchi" },
          { id: 11, name: "UPES SOL - Dehradun" },
          { id: 12, name: "BRAU - Vishakhapatnam" },
          { id: 13, name: "GNLU - Gandhinagar" },
          { id: 14, name: "BBAU - Lucknow" },
          { id: 15, name: "RGNUL - Patiala" },
          { id: 16, name: "MNLU - Mumbai" }
        ],
      },
      {
        name: "Our Recommended Colleges",
        url: "/college_details/",
        details: [
          { id: 1, name: "SLS - Pune" },
          { id: 2, name: "SOA - Bhubaneswar" },
          { id: 3, name: "KIIT (KSOL) - Bhubaneswar" },
          { id: 4, name: "MSRCL - Bangalore" },
          { id: 5, name: "JSS Law College - Mysore" },
          { id: 6, name: "Bennet University - Gr. Noida" },
          { id: 7, name: "DME - Noida" },
          { id: 8, name: "Amity University - Gurgaon" },
          { id: 9, name: "GD Goenka University - Gurgaon" },
          { id: 10, name: "IILM University - Gurgaon" },
          { id: 11, name: "JECRC University - Jaipur" },
          { id: 12, name: "Dr. D. Y. Patil Law College - Pune" },
          { id: 13, name: "PCU - Pune" },
          { id: 14, name: "UBS Law College - Lucknow" },
          { id: 15, name: "PES University - Bangalore" },
          { id: 16, name: "Alliance School of Law - Bengaluru" }
        ],
      },
    ],
  },
  {
    name: "Nursing",
    subCategory: [
      {
        name: "Popular Exams",
        url: "/exam_details/",
        details: [
          { id: 1, name: "NEET" },
          { id: 2, name: "AIIMS BSc Nursing" },
          { id: 3, name: "BCECE" },
          { id: 4, name: "JIPMER BSc Nursing" },
          { id: 5, name: "WBJEEB - ANM & GNM" },
          { id: 6, name: "JENPAS - UG" },
          { id: 7, name: "MH CET Nursing" },
          { id: 8, name: "CUET" }
        ],
      },
      {
        name: "University Exams",
        url: "/exam_details/",
        details:[
          { id: 1, name: "AMUEEE" },
          { id: 2, name: "BV - BSc Nursing" },
          { id: 3, name: "BV - MSc Nursing" },
          { id: 4, name: "KIITEEE" }
        ],
      },
      {
        name: "Popular Location",
        url: "/colleges?city_id=",
        details: [
          { id: 1, name: "Popular College in Bihar" },
          { id: 2, name: "Popular College in Delhi NCR" },
          { id: 3, name: "Popular College in Dehradun" },
          { id: 4, name: "Popular College in Bangalore" },
          { id: 5, name: "Popular College in Bhubaneshwar" },
          { id: 6, name: "Popular College in Chennai" },
          { id: 7, name: "Popular College in Punjab" },
          { id: 8, name: "Popular College in Haryana" }
        ],
      },
      {
        name: "Popular Courses",
        url: "/course_details/",
        details: [
          { id: 1, name: "A.N.M." },
          { id: 2, name: "G.N.M." },
          { id: 3, name: "B.Sc. Nursing" },
          { id: 4, name: "Diploma Nursing" },
          { id: 5, name: "Post B.Sc. Nursing" },
          { id: 6, name: "M.Sc. Nursing" },
          { id: 7, name: "Ph.D Nursing" }
        ],
      },
      {
        name: "Popular Colleges",
        url: "/college_details/",
        details: [
          { id: 1, name: "AIIMS - Nursing" },
          { id: 2, name: "BHU - Varanasi" },
          { id: 3, name: "AMU - Aligarh" },
          { id: 4, name: "JIPMER - Puducherry" },
          { id: 5, name: "IPU - New Delhi" },
          { id: 6, name: "Ahilya Bai CON - New Delhi" },
          { id: 7, name: "CON, Dr. RML Hospital - New Delhi" },
          { id: 8, name: "Florence Nightingale CON - New Delhi" },
          { id: 9, name: "CON, LHMC - New Delhi" },
          { id: 10, name: "CON, RAK - New Delhi" },
          { id: 11, name: "CON, Safdarjung Hospital - New Delhi" },
          { id: 12, name: "IGIMS - Patna" },
          { id: 13, name: "CON, CMC - Vellore" },
          { id: 14, name: "St. Stephen's Hospital CON - Delhi" },
          { id: 15, name: "SDM INS - Dharwad" },
          { id: 16, name: "JSS CON - Mysuru" }
        ],
      },
      {
        name: "Our Recommended Colleges",
        url: "/college_details/",
        details: [
          { id: 1, name: "SOA - Bhubaneswar" },
          { id: 2, name: "KIIT (KINS) - Bhubaneswar" },
          { id: 3, name: "CON, BVP - Pune" },
          { id: 4, name: "Vivekanand CON - Lucknow" },
          { id: 5, name: "St. John's, CON - Vellore" },
          { id: 6, name: "Holy Family, CON - New Delhi" },
          { id: 7, name: "DBUU - Dehradun" },
          { id: 8, name: "SVCN - Bengaluru" },
          { id: 9, name: "CON, CMC - Ludhiana" },
          { id: 10, name: "Desh Bhagat University - Punjab" },
          { id: 11, name: "AIHE, Patna" },
          { id: 12, name: "VGU - Jaipur" },
          { id: 13, name: "Bangalore City, CON - Bangalore" },
          { id: 14, name: "Himalaya Institute - Patna" },
          { id: 15, name: "RITEE - Raipur" },
          { id: 16, name: "NNI - Ludhiana" }
        ],
      },
    ],
  },
  {
    name: "Agriculture",
    subCategory: [
      {
        name: "Popular Exams",
        url: "/exam_details/",
        details: [
          { id: 1, name: "CUET UG" },
          { id: 2, name: "CUET PG" },
          { id: 3, name: "BCECE" },
          { id: 4, name: "KEAM" },
          { id: 5, name: "SHUATS - SOET" },
          { id: 6, name: "MHT CET" }
        ]
      },
      {
        name: "University Exams",
        url: "/exam_details/",
        details: [
        
        ],
      },
      {
        name: "Popular Location",
        url: "/colleges?city_id=",
        details:[
          { id: 1, name: "Popular College in Bihar" },
          { id: 2, name: "Popular College in Delhi NCR" },
          { id: 3, name: "Popular College in Dehradun" },
          { id: 4, name: "Popular College in Bangalore" },
          { id: 5, name: "Popular College in Bhubaneshwar" },
          { id: 6, name: "Popular College in Chennai" },
          { id: 7, name: "Popular College in Punjab" },
          { id: 8, name: "Popular College in Haryana" }
        ],
      },
      {
        name: "Popular Courses",
        url: "/course_details/",
        details:[
          { id: 1, name: "B.Sc. Agriculture" },
          { id: 2, name: "B.Tech. Agriculture" },
          { id: 3, name: "B.Sc. Horticulture" },
          { id: 4, name: "B.Sc. Dairy Technology" },
          { id: 5, name: "B.Sc. Forestry" },
          { id: 6, name: "B.Sc. Animal Husbandry & Dairying" },
          { id: 7, name: "B.Sc. Fisheries" },
          { id: 8, name: "B.Sc. Agribusiness Management" },
          { id: 9, name: "M.Sc./M.Tech. Agriculture" },
          { id: 10, name: "M.Phil./Ph.D. Agriculture" }
        ],
      },
      {
        name: "Popular Colleges",
        url: "/college_details/",
        details:[
          { id: 1, name: "ICAR-IARI - New Delhi" },
          { id: 2, name: "PAU - Ludhiana" },
          { id: 3, name: "BHU - Varanasi" },
          { id: 4, name: "CCS HAU - Hisar" },
          { id: 5, name: "GBPUA&T - Pantnagar" },
          { id: 6, name: "UAS - Bengaluru" },
          { id: 7, name: "Dr. YSP University - Solan" },
          { id: 8, name: "UAS - Dharwad" },
          { id: 9, name: "AAU - Anand" },
          { id: 10, name: "SKUAST - Srinagar" },
          { id: 11, name: "WBUAFS - Kolkata" },
          { id: 12, name: "CAU - Imphal" },
          { id: 13, name: "LUVAS - Hisar" },
          { id: 14, name: "KUFOS - Kochi" },
          { id: 15, name: "TNJFU - Nagapattinam" },
          { id: 16, name: "SVVU - Tirupati" }
        ],
      },
      {
        name: "Our Recommended Colleges",
        url: "/college_details/",
        details:[
          { id: 1, name: "RPCAU - Samastipur" },
          { id: 2, name: "BAU - Bhagalpur" },
          { id: 3, name: "Annamalai University - Annamalainagar" },
          { id: 4, name: "ANGRAU - Guntur" },
          { id: 5, name: "UBKV - Cooch Behar" },
          { id: 6, name: "IGKV - Raipur" },
          { id: 7, name: "BCKV - Nadia" },
          { id: 8, name: "SHUATS - Prayagraj" },
          { id: 9, name: "College of Agriculture - Pune" },
          { id: 10, name: "Jagannath University - Bahadurgarh" },
          { id: 11, name: "GD Goenka University - Gurgaon" },
          { id: 12, name: "Amity University - Noida" },
          { id: 13, name: "HIT - Dehradun" },
          { id: 14, name: "Mangalayatan University - Aligarh" },
          { id: 15, name: "JNU - Jaipur" },
          { id: 16, name: "VGU - Jaipur" }
        ],
      },
    ],
  },
  {
    name: "Design",
    subCategory: [
      {
        name: "Popular Exams",
        url: "/exam_details/",
        details: [
          { id: 1, name: "CUET-UG" },
          { id: 2, name: "NIFT Entrance Exam" },
          { id: 3, name: "CUET-PG" },
          { id: 4, name: "UCEED" },
          { id: 5, name: "SEED" },
          { id: 6, name: "NID Entrance Exam" },
          { id: 7, name: "AIEED" },
          { id: 8, name: "KALSEE" }
        ],
      },
      {
        name: "University Exams",
        url: "/exam_details/",
        details:[
          { id: 1, name: "NMIMS DAT" },
          { id: 2, name: "MITID DAT" }
        ],
      },
      {
        name: "Popular Location",
        url: "/colleges?city_id=",
        details: [
          { id: 1, name: "Popular College in Bangalore" },
          { id: 2, name: "Popular College in Delhi NCR" },
          { id: 3, name: "Popular College in Kolkata" },
          { id: 4, name: "Popular College in Pune" },
          { id: 5, name: "Popular College in Dehradun" },
          { id: 6, name: "Popular College in Bhubaneshwar" },
          { id: 7, name: "Popular College in Chennai" },
          { id: 8, name: "Popular College in Jaipur" }
        ],
      },
      {
        name: "Popular Courses",
        url: "/course_details/",
        details: [
          { id: 1, name: "B.Des." },
          { id: 2, name: "M.Des." },
          { id: 3, name: "M.Phil/Ph.D in Design" },
          { id: 4, name: "Bachelor of Animation" }
        ],
      },
      {
        name: "Popular Colleges",
        url: "/college_details/",
        details:  [
          { id: 1, name: "NID - Ahmedabad" },
          { id: 2, name: "NID - Bengaluru" },
          { id: 3, name: "IIT - New Delhi" },
          { id: 4, name: "IIT - Mumbai" },
          { id: 5, name: "IIT - Guwahati" },
          { id: 6, name: "IIT - Kanpur" },
          { id: 7, name: "IIT - Hyderabad" },
          { id: 8, name: "DTU - New Delhi" },
          { id: 9, name: "NIFT - New Delhi" },
          { id: 10, name: "NIFT - Gandhinagar" },
          { id: 11, name: "NIFT - Hyderabad" },
          { id: 12, name: "NIFT - Bangalore" },
          { id: 13, name: "NIFT - Chennai" },
          { id: 14, name: "NIFT - Navi Mumbai" },
          { id: 15, name: "IPU - New Delhi" },
          { id: 16, name: "NIFT - Patna" }
        ],
      },
      {
        name: "Our Recommended Colleges",
        url: "/college_details/",
        details:  [
          { id: 1, name: "SID - Pune" },
          { id: 2, name: "NMIMS SOD - Mumbai" },
          { id: 3, name: "KIIT - Bhubaneshwar" },
          { id: 4, name: "MIT ADT - Pune" },
          { id: 5, name: "DBUU - Dehradun" },
          { id: 6, name: "ASFT - Noida" },
          { id: 7, name: "JD Institute - Bangalore" },
          { id: 8, name: "Pearl Academy - New Delhi" },
          { id: 9, name: "IMS DIA - Noida" },
          { id: 10, name: "Presidency University - Bangalore" },
          { id: 11, name: "VIFT - Meerut" },
          { id: 12, name: "The Oxford College of Science - Bangalore" },
          { id: 13, name: "Galgotias University - Greater Noida" },
          { id: 14, name: "MSRUAS - Bangalore" },
          { id: 15, name: "DRIEMS University - Cuttack" },
          { id: 16, name: "Pearl Academy - Mumbai" }
        ],
      },
    ],
  },
  {
    name: "Art, Science and Commerce",
    subCategory: [
      {
        name: "Popular Exams",
        url: "/exam_details/",
        details:  [
          { id: 1, name: "CUET UG" },
          { id: 2, name: "CUET PG" },
          { id: 3, name: "JAM" },
          { id: 4, name: "GAT-B" }
        ],
      },
      {
        name: "University Exams",
        url: "/exam_details/",
        details: [
          
        ],
      },
      {
        name: "Popular Locations",
        url: "/colleges?city_id=",
        details: [
          { id: 1, name: "Popular College in Bangalore" },
          { id: 2, name: "Popular College in Delhi NCR" },
          { id: 3, name: "Popular College in Kolkata" },
          { id: 4, name: "Popular College in Pune" },
          { id: 5, name: "Popular College in Dehradun" },
          { id: 6, name: "Popular College in Bhubaneshwar" },
          { id: 7, name: "Popular College in Chennai" },
          { id: 8, name: "Popular College in Jaipur" }
        ],
      },
      {
        name: "Popular Courses",
        url: "/course_details/",
        details:[
          { id: 1, name: "BA" },
          { id: 2, name: "B.Sc." },
          { id: 3, name: "BCom" },
          { id: 4, name: "BFA" },
          { id: 5, name: "BSW" },
          { id: 6, name: "MA" },
          { id: 7, name: "MSc" },
          { id: 8, name: "MCom" },
          { id: 9, name: "M.Phil." }
        ],
      },
      {
        name: "Popular Colleges",
        url: "/college_details/",
        details: [
          { id: 1, name: "Miranda House - New Delhi" },
          { id: 2, name: "Presidency College - Chennai" },
          { id: 3, name: "Madras Christian College - Chennai" },
          { id: 4, name: "Hindu College - New Delhi" },
          { id: 5, name: "Hansraj College - New Delhi" },
          { id: 6, name: "Kirori Mal College - Delhi" },
          { id: 7, name: "ARSD College - New Delhi" },
          { id: 8, name: "Gargi College - New Delhi" },
          { id: 9, name: "KJSAC - Mumbai" },
          { id: 10, name: "Ramjas College - New Delhi" },
          { id: 11, name: "BHU - Varanasi" },
          { id: 12, name: "JMI University - New Delhi" },
          { id: 13, name: "St Xavier's College - Ahmedabad" },
          { id: 14, name: "DCAC - New Delhi" },
          { id: 15, name: "St Andrew's College - Mumbai" },
          { id: 16, name: "Kamla Nehru College - Delhi" }
        ],
      },
      {
        name: "Our Recommended Colleges",
        url: "/college_details/",
        details:[
          { id: 1, name: "University of Delhi - Delhi" },
          { id: 2, name: "Uttranchal University - Dehradun" },
          { id: 3, name: "Panjab University - Chandigarh" },
          { id: 4, name: "University of Mumbai - Mumbai" },
          { id: 5, name: "Savitribai Phule Pune University - Pune" },
          { id: 6, name: "St. Xavier's College - Mumbai" },
          { id: 7, name: "SCAC - Pune" },
          { id: 8, name: "NMIMS - Mumbai" },
          { id: 9, name: "MSRCASC - Bangalore" },
          { id: 10, name: "Mount Carmel College - Bangalore" },
          { id: 11, name: "Christ University - Bangalore" },
          { id: 12, name: "Indraprastha College for Women - New Delhi" },
          { id: 13, name: "Maharaja Agrasen College - New Delhi" },
          { id: 14, name: "SGTB Khalsa College - New Delhi" },
          { id: 15, name: "SRMIST - Chennai" },
          { id: 16, name: "KIIT - Bhubaneswar" }
        ],
      },
    ],
  },
  {
    "name": "Architecture and Planning",
    "subCategory": [
      {
        "name": "Popular Exams",
        "url": "exam_details/",
        "details": [
          { id: 1, name: "JEE MAIN" },
          { id: 2, name: "NATA" },
          { id: 3, name: "AAT" },
          { id: 4, name: "CUET" },
          { id: 5, name: "GATE" },
          { id: 6, name: "MAH CET" },
          { id: 7, name: "COMEDK" }
        ]
      },
      {
        "name": "University Exams",
        "url": "exam_details/",
        "details": []
      },
      {
        "name": "Popular Location",
        "url": "colleges?city_id=",
        "details":[
          { id: 1, name: "Popular College in Bangalore" },
          { id: 2, name: "Popular College in Delhi NCR" },
          { id: 3, name: "Popular College in Kolkata" },
          { id: 4, name: "Popular College in Pune" },
          { id: 5, name: "Popular College in Dehradun" },
          { id: 6, name: "Popular College in Jaipur" },
          { id: 7, name: "Popular College in Chennai" }
        ]
      },
      {
        "name": "Popular Courses",
        "url": "course_details/",
        "details":  [
          { id: 1, name: "B.Arch." },
          { id: 2, name: "M.Arch." },
          { id: 3, name: "B.Plan." },
          { id: 4, name: "M.Plan." }
        ]
      },
      {
        "name": "Popular Colleges",
        "url": "college_details/",
        "details":[
          { id: 1, name: "IIT - Roorkee, Kharagpur" },
          { id: 2, name: "NIT - Calicut, Tiruchirappalli" },
          { id: 3, name: "IIEST - Shibpur" },
          { id: 4, name: "SPA - New Delhi" },
          { id: 5, name: "CEPT University - Ahmedabad" },
          { id: 6, name: "JMI University - New Delhi" },
          { id: 7, name: "NIT - Rourkela, Nagpur" },
          { id: 8, name: "SPA - Bhopal" },
          { id: 9, name: "AMU - Aligarh" },
          { id: 10, name: "NIT - Jaipur, Bhopal, Patna" },
          { id: 11, name: "BIT - Ranchi" },
          { id: 12, name: "SPA - Mysore" },
          { id: 13, name: "SPA - Vijayawada" },
          { id: 14, name: "Dr. MGR Institute - Chennai" },
          { id: 15, name: "CCA - Chandigarh" },
          { id: 16, name: "MSAP, MAHE - Udupi" }
        ]
      },
      {
        "name": "Our Recommended Colleges",
        "url": "college_details/",
        "details": [
          { id: 1, name: "RIT - Bengaluru" },
          { id: 2, name: "BMS COA - Bengaluru" },
          { id: 3, name: "VIT - Chennai" },
          { id: 4, name: "KIIT - Bhubaneshwar" },
          { id: 5, name: "SRMIST - Chennai" },
          { id: 6, name: "Anna University - Chennai" },
          { id: 7, name: "GITM - Visakhapatnam" },
          { id: 8, name: "NMIMS - Mumbai" },
          { id: 9, name: "BVP COA - Pune" },
          { id: 10, name: "Amity University - Noida" },
          { id: 11, name: "Galgotias University - Gr. Noida" },
          { id: 12, name: "Sharda SAP - Gr. Noida" },
          { id: 13, name: "UVCE - Bangalore" },
          { id: 14, name: "RV COA - Bangalore" },
          { id: 15, name: "Techno India University - Salt Lake" },
          { id: 16, name: "Chandigarh University - Chandigarh" }
        ]
      }
    ]
  },
  {
    "name": "Computer Application and IT",
    "subCategory": [
      {
        "name": "Popular Exams",
        "url": "exam_details/",
        "details": [
          { id: 1, name: "CUET UG" },
          { id: 2, name: "CUET PG" },
          { id: 3, name: "OJEE" },
          { id: 4, name: "MAH BCA CET" },
          { id: 5, name: "MAH MCA CET" },
          { id: 6, name: "NIMCET" },
          { id: 7, name: "IPU CET" }
        ]
      },
      {
        "name": "University Exams",
        "url": "exam_details/",
        "details": [
          { id: 1, name: "BVP - BUMAT" },
          { id: 2, name: "BVP - BMAT" },
          { id: 3, name: "KITEEE" },
          { id: 4, name: "SET" }
        ]
      },
      {
        "name": "Popular Location",
        "url": "colleges?city_id=",
        "details": [
          { id: 1, name: "Popular College in Bangalore" },
          { id: 2, name: "Popular College in Delhi NCR" },
          { id: 3, name: "Popular College in Kolkata" },
          { id: 4, name: "Popular College in Pune" },
          { id: 5, name: "Popular College in Dehradun" },
          { id: 6, name: "Popular College in Jaipur" },
          { id: 7, name: "Popular College in Chennai" }
        ]
      },
      {
        "name": "Popular Courses",
        "url": "course_details/",
        "details": [
          { id: 1, name: "B.C.A." },
          { id: 2, name: "M.C.A." },
          { id: 3, name: "D.C.A." },
          { id: 4, name: "B.Sc. IT" },
          { id: 5, name: "P.G.D.C.A." },
          { id: 6, name: "Ph.D in Computer Applications" },
          { id: 7, name: "M.Sc in Computer Applications" }
        ]
      },
      {
        "name": "Popular Colleges",
        "url": "college_details/",
        "details": [
          { id: 1, name: "University of Rajasthan - Jaipur" },
          { id: 2, name: "University of Lucknow - Lucknow" },
          { id: 3, name: "University of Kerala - Thiruvananthapuram" },
          { id: 4, name: "Christ University - Bangalore" },
          { id: 5, name: "University of Allahabad - Allahabad" },
          { id: 6, name: "Bundelkhand University - Jhansi" },
          { id: 7, name: "University of Burdwan - Bardhaman" },
          { id: 8, name: "VIT University - Vellore" },
          { id: 9, name: "Presidency University - Bangalore" },
          { id: 10, name: "SRM University - Chennai" },
          { id: 11, name: "Sathyabama University - Chennai" },
          { id: 12, name: "GITAM University - Visakhapatnam" },
          { id: 13, name: "NIMS University - Jaipur" },
          { id: 14, name: "NIM - Mumbai" },
          { id: 15, name: "GLS ICA - Ahmedabad" },
          { id: 16, name: "Xavier's ICA - Ahmedabad" }
        ]
      },
      {
        "name": "Our Recommended Colleges",
        "url": "college_details/",
        "details": [
          { id: 1, name: "BVP University - Pune" },
          { id: 2, name: "SICSR - Pune" },
          { id: 3, name: "IMS - Noida" },
          { id: 4, name: "KIIT - Bhubaneswar" },
          { id: 5, name: "IEM - Kolkata" },
          { id: 6, name: "JIIT - Noida" },
          { id: 7, name: "IITM - New Delhi" },
          { id: 8, name: "JBIT - Dehradun" },
          { id: 9, name: "IIMTCM - Greater Noida" },
          { id: 10, name: "UPES SCS - Dehradun" },
          { id: 11, name: "MIT ADT - Pune" },
          { id: 12, name: "PES University - Bangalore" },
          { id: 13, name: "Galgotias University - Gr. Noida" },
          { id: 14, name: "Tula's Institute - Dehradun" },
          { id: 15, name: "RIT - Roorkee" },
          { id: 16, name: "VIPS - New Delhi" }
        ]
      }
    ]
  },
  {
    "name": "Pharmacy",
    "subCategory": [
      {
        "name": "Popular Exams",
        "url": "exam_details/",
        "details": [
          { id: 1, name: "GPAT" },
          { id: 2, name: "NIPER JEE" },
          { id: 3, name: "CUET" },
          { id: 4, name: "BCECE / BCECE-LE" },
          { id: 5, name: "DCECE" },
          { id: 6, name: "MHTCET" },
          { id: 7, name: "WBJEE Pharmacy" }
        ]
      },
      {
        "name": "University Exams",
        "url": "exam_details/",
        "details":  [
          { id: 1, name: "BV-BPharm" },
          { id: 2, name: "BV-PharmPG" },
          { id: 3, name: "SAAT" },
          { id: 4, name: "UPESPAT" },
          { id: 5, name: "MHTCET" },
          { id: 6, name: "SRMJEEE" }
        ]
      },
      {
        "name": "Popular Location",
        "url": "colleges?city_id=",
        "details": [
          { id: 1, name: "Popular College in Bihar" },
          { id: 2, name: "Popular College in Uttar Pradesh" },
          { id: 3, name: "Popular College in Uttarakhand" },
          { id: 4, name: "Popular College in Karnataka" },
          { id: 5, name: "Popular College in Chhattisgarh" },
          { id: 6, name: "Popular College in Telangana" },
          { id: 7, name: "Popular College in Punjab" }
        ]
      },
      {
        "name": "Popular Courses",
        "url": "course_details/",
        "details": [
          { id: 1, name: "D.Pharm" },
          { id: 2, name: "B.Pharm / B.Pharm (L.E.)" },
          { id: 3, name: "PharmD" },
          { id: 4, name: "M.Pharm" },
          { id: 5, name: "Ph.D in Pharmacy" },
          { id: 6, name: "B.Sc. in Pharmaceutical Science" }
        ]
      },
      {
        "name": "Popular Colleges",
        "url": "college_details/",
        "details": [
          { id: 1, name: "Jamia Hamdard - New Delhi" },
          { id: 2, name: "NIPER - Hyderabad" },
          { id: 3, name: "BITS - Pilani" },
          { id: 4, name: "JSS COP - Ooty" },
          { id: 5, name: "Panjab University - Chandigarh" },
          { id: 6, name: "MCOPS - Manipal" },
          { id: 7, name: "NIPER - Mohali" },
          { id: 8, name: "SVKM's NMIMS - Mumbai" },
          { id: 9, name: "SRMIST - Chennai" },
          { id: 10, name: "Amrita - Coimbatore" },
          { id: 11, name: "DPSRU - Delhi" },
          { id: 12, name: "NIPER - Raebareli" },
          { id: 13, name: "NIPER - Ahmedabad" },
          { id: 14, name: "BIT - Mesra" },
          { id: 15, name: "Dr. D Y Patil IPSR - Pune" },
          { id: 16, name: "Annamalai University - Annamalainagar" }
        ]
      },
      {
        "name": "Our Recommended Colleges",
        "url": "college_details/",
        "details": [
          { id: 1, name: "NMIMS - Mumbai" },
          { id: 2, name: "BVP University - Pune" },
          { id: 3, name: "KIIT SOP - Bhubaneswar" },
          { id: 4, name: "SOA - Bhubaneswar" },
          { id: 5, name: "KIET - Ghaziabad" },
          { id: 6, name: "NIET - Noida" },
          { id: 7, name: "MIT WPU - Pune" },
          { id: 8, name: "Galgotias University - Gr. Noida" },
          { id: 9, name: "GNIPST - Kolkata" },
          { id: 10, name: "BCRCP - Durgapur" },
          { id: 11, name: "SHUATS - Prayagraj" },
          { id: 12, name: "Sharda University - Gr. Noida" },
          { id: 13, name: "GLA University - Mathura" },
          { id: 14, name: "ACCOP - B G Nagar" },
          { id: 15, name: "AKU - Patna" },
          { id: 16, name: "MIT - Muzaffarpur" }
        ]
      }
    ]
  },
  {
    "name": "Paramedical",
    "subCategory": [
      {
        "name": "Popular Exams",
        "url": "exam_details/",
        "details": [
          { id: 1, name: "AIIMS Paramedical" },
          { id: 2, name: "PGIMER Paramedical" },
          { id: 3, name: "JIPMER Paramedical" },
          { id: 4, name: "CUET" },
          { id: 5, name: "MHT CET" },
          { id: 6, name: "KEAM" },
          { id: 7, name: "BCECE / DCECE Paramedical" }
        ]
      },
      {
        "name": "University Exams",
        "url": "exam_details/",
        "details":  [
          { id: 1, name: "SRMJEEE" },
          { id: 2, name: "Manipal MET" }
        ]
      },
      {
        "name": "Popular Location",
        "url": "colleges?city_id=",
        "details":  [
          { id: 1, name: "Popular College in Bihar" },
          { id: 2, name: "Popular College in Uttar Pradesh" },
          { id: 3, name: "Popular College in Uttarakhand" },
          { id: 4, name: "Popular College in Karnataka" },
          { id: 5, name: "Popular College in Chhattisgarh" },
          { id: 6, name: "Popular College in Telangana" },
          { id: 7, name: "Popular College in Punjab" }
        ]
      },
      {
        "name": "Popular Courses",
        "url": "course_details/",
        "details": [
          { id: 1, name: "B.Sc. / M.Sc. Paramedical" },
          { id: 2, name: "D.M.L.T. / B.M.L.T. / M.M.L.T." },
          { id: 3, name: "B.M.R.I.T. / M.R.I.T." },
          { id: 4, name: "Anesthesia Technician" },
          { id: 5, name: "OT Technician" },
          { id: 6, name: "Optometry Technician" },
          { id: 7, name: "D.P.T. / B.P.T. / M.P.T." },
          { id: 8, name: "B.O.T. / M.O.T." },
          { id: 9, name: "B.O.T.T. / M.O.T.T." }
        ]
      },
      {
        "name": "Popular Colleges",
        "url": "college_details/",
        "details": [
          { id: 1, name: "AIIMS" },
          { id: 2, name: "PGIMER" },
          { id: 3, name: "JIPMER" },
          { id: 4, name: "CMC - Vellore" },
          { id: 5, name: "BHU - Varanasi" },
          { id: 6, name: "AMU - Aligarh" },
          { id: 7, name: "Jamia Hamdard - New Delhi" },
          { id: 8, name: "IGIMS - Patna" },
          { id: 9, name: "KGMU - Lucknow" },
          { id: 10, name: "MAMC - New Delhi" },
          { id: 11, name: "PMC - Patna" },
          { id: 12, name: "TMU CPS - Moradabad" },
          { id: 13, name: "Manipal University - Manipal" },
          { id: 14, name: "HIMSR - New Delhi" },
          { id: 15, name: "MMC - Mysuru" },
          { id: 16, name: "DYPU - Mumbai" }
        ]
      },
      {
        "name": "Our Recommended Colleges",
        "url": "college_details/",
        "details": [
          { id: 1, name: "SIHS - Pune" },
          { id: 2, name: "BVP UMC - Pune" },
          { id: 3, name: "KLE University AHS - Belagavi" },
          { id: 4, name: "GMC - Hyderabad" },
          { id: 5, name: "AIHE - Patna" },
          { id: 6, name: "DRIEMS University - Cuttack" },
          { id: 7, name: "Uttaranchal University - Dehradun" },
          { id: 8, name: "IIMT University - Meerut" },
          { id: 9, name: "NIMS University - Jaipur" },
          { id: 10, name: "KIMS - Karad" },
          { id: 11, name: "SIMATS - Chennai" },
          { id: 12, name: "JNU - Jaipur" },
          { id: 13, name: "VMMC - New Delhi" },
          { id: 14, name: "DMIHER - Wardha" },
          { id: 15, name: "Bundelkhand University - Jhansi" },
          { id: 16, name: "Galgotias University - Gr. Noida" }
        ]
      }
    ]
  },
  
  
  
];
const moreMenuItems = [
  { label: "Blogs", url: "/blogs" },
  { label: "FAQ's", url: "/faqs" },
  { label: "Testimonials", url: "/reviews" },
  { label: "Write Review", url: "/write-review" },
  { label: "Fill Form", url: "/application-form" },
  { label: "Job Ready Courses", url: "#" },
  { label: "Scholarships", url: "#" },
  { label: "Visual Stories", url: "/news_updates#visualStory" },
  // { label: "Boards", url: "#" },
  { label: "Join Us", url: "#newsLetter" },
  { label: "Contact Us", url: "#" },
  { label: "About Us", url: "/about" },
];
const badge = [
  "counselling",
  "scholorship",
  "online application",
  "admission guidance",
];

const MenuAccordion = ({ data }) => {
  const checkUrl = (params) => {
    if (params.includes("exam")) return "exams";
    if (params.includes("course")) return "courses";
    return "colleges";
  };

  const renderedAccordion = useMemo(() => {
    return data.map((category, categoryIndex) => (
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
            {category.subCategory?.map((sub, subIndex) => (
              <AccordionItem
                key={subIndex}
                value={sub.name}
                className="border-b-0"
              >
                <AccordionTrigger className="px-2 h-8 text-sm font-medium rounded-md">
                  {sub.name}
                </AccordionTrigger>
                <AccordionContent className="border-b-0 px-1">
                  {sub.details?.map((detail, detailIndex) => (
                    <Link
                      key={detailIndex}
                      href={`${sub.url}${detail.id}-${detail.name}`}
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
    ));
  }, [data]);

  return (
    <Accordion type="multiple" className="w-full">
      {renderedAccordion}
    </Accordion>
  );
};

const Navbar = () => {
  const pathname = usePathname(); // Get the current URL path

  const isActiveRoute = (path) => pathname === path;

  const {
    toggleSearch,
    toggleShareMenu,
    isUserLoggedIn,
    isAuthModalOpen,
    setUserLoggedIn,
    handleLogOut,
    setAuthModalOpen,
    setAskQuestionOpen,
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
      {/* <ul className="flex md:hidden pb-1 pt-4 bg-[var(--active-color)] mb-0 border-b justify-around flex-wrap whitespace-nowrap text-sm text-white">
        {badge.map((item, index) => (
          <li key={index}>
            <CustomBadge object={item} />
          </li>
        ))}
      </ul> */}
      <div className="z-30 sticky border-b border-white top-[0px] md:top-0">
        <header className="bg-[var(--active-color)]  relative  left-0 overflow-x-hidden py-1 md:py-0 ">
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
                      onClick={()=>setAskQuestionOpen(true)}
                      className=" flex-col mt-1 items-center justify-center text-center"
                    >
                      <TbMessage2Question className="text-lg -mb-2 font-bold" />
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
                                <DropdownMenuShortcut
                                  className={
                                    "text-[#0f0d0d86] group-hover:text-white"
                                  }
                                >
                                  Ctrl + D
                                </DropdownMenuShortcut>
                              </DropdownMenuItem>
                            </Link>
                            <Link href={"/profile"}>
                              <DropdownMenuItem className=" group hover:bg-[var(--active-color)] hover:text-white cursor-pointer">
                                Profile
                                <DropdownMenuShortcut
                                  className={
                                    "text-[#0f0d0d86] group-hover:text-white"
                                  }
                                >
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
                            <DropdownMenuShortcut>
                              Ctrl + Q
                            </DropdownMenuShortcut>
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    ) : (
                      <button
                        onClick={() => setAuthModalOpen(true)}
                        title="Login"
                        className=" flex flex-col items-center justify-center text-center"
                      >
                        <LuCircleUser className="text-lg  font-bold" />
                        <span className=" text-xs font-normal">Login</span>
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
                              <DropdownMenuShortcut
                                className={
                                  "text-[#0f0d0d86] group-hover:text-white"
                                }
                              >
                                Ctrl + D
                              </DropdownMenuShortcut>
                            </DropdownMenuItem>
                          </Link>
                          <Link href={"/profile"}>
                            <DropdownMenuItem className=" group hover:bg-[var(--active-color)] hover:text-white cursor-pointer">
                              Profile
                              <DropdownMenuShortcut
                                className={
                                  "text-[#0f0d0d86] group-hover:text-white"
                                }
                              >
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
                    onClick={()=>setAskQuestionOpen(true)}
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
              isActiveRoute("/news_updates") &&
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
