'use client'
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { formatString } from "../helperFuncions";

const DropDownContent = ({object}) => {
  return (
    <div className="flex-1 gap-3 grid grid-cols-4 h-[500px] max-h-[75dvh] overflow-auto ">
      <div>
        <div>
          <p>{object[0].title}</p>
          <div className="flex flex-col">
            {object[0].items.map((item, index) => (
              <Link href={`/exams/${item.id + '-'+formatString(item.name)}`}
                key={index}
                className="py-1 text-xs text-[var(--active-color)] hover:font-semibold hover:underline  cursor-pointer"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p>{object[1].title}</p>
          <div className="flex flex-col">
            {object[1].items.map((item, index) => (
              <Link href={`/exams/${item.id + '-'+formatString(item.name)}`}
                key={index}
                className="py-1 text-xs text-[var(--active-color)] hover:font-semibold hover:underline  cursor-pointer"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div>
        <div>
          <p>{object[2].title}</p>
          <div className="flex flex-col">
            {object[2].items.map((item, index) => (
              <Link href={`/colleges?city_id=${item.id}`}
                key={index}
                className="py-1 text-xs text-[var(--active-color)] hover:font-semibold hover:underline  cursor-pointer"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p>{object[3].title}</p>
          <div className="flex flex-col">
            {object[3].items.map((item, index) => (
              <Link href={`/courses/${item.id + '-'+formatString(item.name)}`}
                key={index}
                className="py-1 text-xs text-[var(--active-color)] hover:font-semibold hover:underline  cursor-pointer"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div>
        <p>{object[4].title}</p>
        <div className="flex flex-col">
          {object[4].items.map((item, index) => (
            <Link href={`/colleges/${item.id + '-'+formatString(item.name)}`}
              key={index}
              className="py-1 text-xs text-[var(--active-color)] hover:font-semibold hover:underline  cursor-pointer"
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
      <div>
        <p>{object[5].title}</p>
        <div className="flex flex-col">
          {object[5].items.map((item, index) => (
            <Link href={`/colleges/${item.id + '-'+formatString(item.name)}`}
              key={index}
              className="py-1 text-xs text-[var(--active-color)] hover:font-semibold hover:underline  cursor-pointer"
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

const MegaDrop = () => {
    

  const Engineering = [
    {
      title: "Popular Exams",
      items: [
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
      title: "University Exams",
      items: [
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
      title: "Popular Location",
      items: [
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
      title: "Popular Courses",
      items: [
        { id: 1, name: "B.Tech/ B.E." },
        { id: 2, name: "M.Tech/ M.E." },
        { id: 3, name: "Diploma Engineering" },
        { id: 4, name: "B.Tech/ B.E. + M.Tech/ M.E." },
        { id: 5, name: "B.Tech/ B.E. + MBA" },
        { id: 6, name: "B.Tech Lateral Entry" },
      ],
    },
    {
      title: "Popular Colleges",
      items: [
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
        { id: 14, name: "Jaypee- Noida" },
        { id: 15, name: "IEM- Kolkata" },
        { id: 16, name: "MAIT- Delhi" },
        { id: 17, name: "MSIT- Delhi" },
        { id: 18, name: "RV College- Bangalore" },
        { id: 19, name: "DTU- Delhi" },
        { id: 20, name: "NSUT- Delhi" },
      ],
    },
    {
      title: "Our Recommended Colleges",
      items: [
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
        { id: 11, name: "Thapar Institute- Punjab" },
        { id: 12, name: "JSS- Noida" },
        { id: 13, name: "BMS College- Bangalore" },
        { id: 14, name: "PICT- Pune" },
        { id: 15, name: "Galgotias College- Gr Noida" },
        { id: 16, name: "Heritage Institute- Kolkata" },
        { id: 17, name: "A.K. Garg- Ghaziabad" },
        { id: 18, name: "SMVIT- Bangalore" },
        { id: 19, name: "GNIOT- Gr Noida" },
        { id: 20, name: "MIT- Pune" },
      ],
    },
  ];
  const Medical = [
    {
      title: "Popular Exams",
      items: [
        { id: 1, name: "NEET UG" },
        { id: 2, name: "AIIMS MBBS" },
        { id: 3, name: "JIPMER" },
        { id: 4, name: "BHU PMT" },
        { id: 5, name: "CMC Vellore" },
        { id: 6, name: "KLEE" },
        { id: 7, name: "NEET PG" },
        { id: 8, name: "INI CET" },
      ],
    },
    {
      title: "University Exams",
      items: [
        { id: 1, name: "AIIMS Entrance Exam" },
        { id: 2, name: "JIPMER Entrance Exam" },
        { id: 3, name: "BHU PMT" },
        { id: 4, name: "CMC Vellore Exam" },
        { id: 5, name: "MCC NEET Counselling" },
        { id: 6, name: "RUHS Medical" },
      ],
    },
    {
      title: "Popular Location",
      items: [
        { id: 1, name: "Popular Medical College in Delhi" },
        { id: 2, name: "Popular Medical College in Bangalore" },
        { id: 3, name: "Popular Medical College in Pune" },
        { id: 4, name: "Popular Medical College in Chennai" },
        { id: 5, name: "Popular Medical College in Kolkata" },
        { id: 6, name: "Popular Medical College in Hyderabad" },
        { id: 7, name: "Popular Medical College in Mumbai" },
        { id: 8, name: "Popular Medical College in Lucknow" },
        { id: 9, name: "Popular Medical College in Jaipur" },
        { id: 10, name: "Popular Medical College in Varanasi" },
      ],
    },
    {
      title: "Popular Courses",
      items: [
        { id: 1, name: "MBBS" },
        { id: 2, name: "BDS" },
        { id: 3, name: "BAMS" },
        { id: 4, name: "BHMS" },
        { id: 5, name: "BPT" },
        { id: 6, name: "BMLT" },
        { id: 7, name: "MDS" },
        { id: 8, name: "MD/MS" },
        { id: 9, name: "MBBS + MD" },
        { id: 10, name: "PG Diploma" },
      ],
    },
    {
      title: "Popular Colleges",
      items: [
        { id: 1, name: "AIIMS- Delhi" },
        { id: 2, name: "JIPMER- Puducherry" },
        { id: 3, name: "CMC Vellore" },
        { id: 4, name: "KEM Hospital- Mumbai" },
        { id: 5, name: "Christian Medical College- Ludhiana" },
        { id: 6, name: "BHU- Varanasi" },
        { id: 7, name: "King George's Medical University- Lucknow" },
        { id: 8, name: "Manipal College of Medical Sciences" },
        { id: 9, name: "Maulana Azad Medical College- Delhi" },
        { id: 10, name: "Madras Medical College- Chennai" },
        { id: 11, name: "Sree Chitra Tirunal Institute for Medical Sciences and Technology- Thiruvananthapuram" },
        { id: 12, name: "St. John's Medical College- Bangalore" },
        { id: 13, name: "Sri Ramachandra Medical College- Chennai" },
        { id: 14, name: "Bangalore Medical College- Bangalore" },
        { id: 15, name: "Mysore Medical College- Mysore" },
      ],
    },
    {
      title: "Our Recommended Colleges",
      items: [
        { id: 1, name: "AIIMS- Delhi" },
        { id: 2, name: "JIPMER- Puducherry" },
        { id: 3, name: "CMC Vellore" },
        { id: 4, name: "KEM Hospital- Mumbai" },
        { id: 5, name: "King George's Medical University- Lucknow" },
        { id: 6, name: "Christian Medical College- Ludhiana" },
        { id: 7, name: "Maulana Azad Medical College- Delhi" },
        { id: 8, name: "Madras Medical College- Chennai" },
        { id: 9, name: "St. John's Medical College- Bangalore" },
        { id: 10, name: "BHU- Varanasi" },
        { id: 11, name: "Sree Chitra Tirunal Institute for Medical Sciences and Technology- Thiruvananthapuram" },
        { id: 12, name: "Manipal College of Medical Sciences" },
        { id: 13, name: "Bangalore Medical College- Bangalore" },
        { id: 14, name: "Mysore Medical College- Mysore" },
      ],
    },
  ];
  const Commerce = [
    {
      title: "Popular Courses",
      items: [
        { id: 1, name: "B.Com" },
        { id: 2, name: "BBA" },
        { id: 3, name: "MBA" },
        { id: 4, name: "CA" },
        { id: 5, name: "CMA" },
        { id: 6, name: "CS" },
        { id: 7, name: "BMS" },
        { id: 8, name: "BBS" },
        { id: 9, name: "BFA" },
        { id: 10, name: "M.Com" },
        { id: 11, name: "ICWA" },
        { id: 12, name: "PGDM" },
      ],
    },
    {
      title: "Popular Exams",
      items: [
        { id: 1, name: "CA CPT" },
        { id: 2, name: "CAT" },
        { id: 3, name: "XAT" },
        { id: 4, name: "CMAT" },
        { id: 5, name: "MAT" },
        { id: 6, name: "NMAT" },
        { id: 7, name: "TISSNET" },
        { id: 8, name: "CMA" },
      ],
    },
    {
      title: "Popular Location",
      items: [
        { id: 1, name: "Top Commerce Colleges in Delhi" },
        { id: 2, name: "Top Commerce Colleges in Bangalore" },
        { id: 3, name: "Top Commerce Colleges in Mumbai" },
        { id: 4, name: "Top Commerce Colleges in Kolkata" },
        { id: 5, name: "Top Commerce Colleges in Chennai" },
        { id: 6, name: "Top Commerce Colleges in Pune" },
        { id: 7, name: "Top Commerce Colleges in Hyderabad" },
        { id: 8, name: "Top Commerce Colleges in Ahmedabad" },
        { id: 9, name: "Top Commerce Colleges in Jaipur" },
        { id: 10, name: "Top Commerce Colleges in Chandigarh" },
      ],
    },
    {
      title: "Popular Colleges",
      items: [
        { id: 1, name: "Shri Ram College of Commerce" },
        { id: 2, name: "St. Xavier's College" },
        { id: 3, name: "Lady Shri Ram College" },
        { id: 4, name: "H.R. College of Commerce and Economics" },
        { id: 5, name: "Loyola College" },
        { id: 6, name: "NMIMS Mumbai" },
        { id: 7, name: "Jai Hind College" },
        { id: 8, name: "Ramjas College" },
        { id: 9, name: "The Oxford College of Business" },
        { id: 10, name: "Symbiosis College of Arts & Commerce" },
      ],
    },
    {
      title: "Our Recommended Colleges",
      items: [
        { id: 1, name: "Shri Ram College of Commerce" },
        { id: 2, name: "St. Xavier's College" },
        { id: 3, name: "Lady Shri Ram College" },
        { id: 4, name: "H.R. College of Commerce and Economics" },
        { id: 5, name: "Loyola College" },
        { id: 6, name: "NMIMS Mumbai" },
        { id: 7, name: "Jai Hind College" },
        { id: 8, name: "Ramjas College" },
        { id: 9, name: "The Oxford College of Business" },
        { id: 10, name: "Symbiosis College of Arts & Commerce" },
      ],
    },
  ];
   
  const Arts = [
    {
      title: "Popular Exams",
      items: [
        { id: 1, name: "NATA" },
        { id: 2, name: "JEE Main (Architecture)" },
        { id: 3, name: "UCEED" },
        { id: 4, name: "AILET" },
        { id: 5, name: "LSAT" },
        { id: 6, name: "IPU CET" },
        { id: 7, name: "CUET" },
        { id: 8, name: "JAM" },
        { id: 9, name: "BHU UET" },
        { id: 10, name: "XAT" },
      ],
    },
    {
      title: "University Exams",
      items: [
        { id: 11, name: "JNU Arts 2025" },
        { id: 12, name: "DU Arts 2025" },
        { id: 13, name: "Banaras Hindu University" },
        { id: 14, name: "BHU Arts 2025" },
        { id: 15, name: "Aligarh Muslim University" },
        { id: 16, name: "Jamia Millia Islamia" },
        { id: 17, name: "Osmania University 2025" },
        { id: 18, name: "Calcutta University 2025" },
      ],
    },
  ];
  
  const Law = [
    {
      title: "Popular Exams",
      items: [
        { id: 19, name: "CLAT" },
        { id: 20, name: "LSAT" },
        { id: 21, name: "AILET" },
        { id: 22, name: "LSAT India" },
        { id: 23, name: "IPU CET Law" },
        { id: 24, name: "SET Law" },
        { id: 25, name: "DU LLB" },
        { id: 26, name: "MH CET Law" },
        { id: 27, name: "BHU Law Entrance" },
        { id: 28, name: "NPAT Law" },
      ],
    },
    {
      title: "University Exams",
      items: [
        { id: 29, name: "National Law University Delhi" },
        { id: 30, name: "NALSAR Hyderabad 2025" },
        { id: 31, name: "NLU Bangalore 2025" },
        { id: 32, name: "GNLU Gandhinagar" },
        { id: 33, name: "Jindal Global Law School" },
        { id: 34, name: "TISS Law 2025" },
        { id: 35, name: "BHU Law Entrance" },
        { id: 36, name: "DU LLB 2025" },
      ],
    },
  ];
  
  const Management = [
    {
      title: "Popular Exams",
      items: [
        { id: 37, name: "CAT" },
        { id: 38, name: "GMAT" },
        { id: 39, name: "XAT" },
        { id: 40, name: "CMAT" },
        { id: 41, name: "SNAP" },
        { id: 42, name: "NMAT" },
        { id: 43, name: "MAT" },
        { id: 44, name: "IIFT" },
        { id: 45, name: "ATMA" },
        { id: 46, name: "TISSNET" },
      ],
    },
    {
      title: "University Exams",
      items: [
        { id: 47, name: "IIM CAT" },
        { id: 48, name: "XLRI Jamshedpur" },
        { id: 49, name: "SPJIMR Mumbai" },
        { id: 50, name: "NMIMS Mumbai" },
        { id: 51, name: "MDI Gurgaon" },
        { id: 52, name: "ISB Hyderabad" },
        { id: 53, name: "TISS Mumbai" },
        { id: 54, name: "FMS Delhi" },
      ],
    },
  ];
  
  const Design = [
    {
      title: "Popular Exams",
      items: [
        { id: 1, name: "NID DAT" },
        { id: 2, name: "NIFT Entrance" },
        { id: 3, name: "UCEED" },
        { id: 4, name: "CEED" },
        { id: 5, name: "AIEED" },
        { id: 6, name: "Pearl Academy" },
        { id: 7, name: "MITID DAT" },
        { id: 8, name: "CEED IIT Bombay" },
        { id: 9, name: "DTU Design" },
        { id: 10, name: "UPES Design" },
      ],
    },
    {
      title: "University Exams",
      items: [
        { id: 11, name: "NID Ahmedabad" },
        { id: 12, name: "NIFT Delhi" },
        { id: 13, name: "UCEED IIT Bombay" },
        { id: 14, name: "MIT Pune" },
        { id: 15, name: "Pearl Academy Delhi" },
        { id: 16, name: "UPES Dehradun" },
        { id: 17, name: "IIT Bombay CEED" },
        { id: 18, name: "Shiv Nadar University" },
      ],
    },
    {
      title: "Popular Locations",
      items: [
        { id: 19, name: "Design Colleges Delhi" },
        { id: 20, name: "Design Colleges Mumbai" },
        { id: 21, name: "Design Colleges Pune" },
        { id: 22, name: "Design Colleges Bangalore" },
        { id: 23, name: "Design Colleges Chennai" },
        { id: 24, name: "Design Colleges Jaipur" },
        { id: 25, name: "Design Colleges Ahmedabad" },
        { id: 26, name: "Design Colleges Kolkata" },
        { id: 27, name: "Design Colleges Noida" },
        { id: 28, name: "Design Colleges Hyderabad" },
      ],
    },
  ];
  
  const Pharmacy = [
    {
      title: "Popular Exams",
      items: [
        { id: 29, name: "GPAT" },
        { id: 30, name: "BCECE Pharmacy" },
        { id: 31, name: "AP EAMCET Pharmacy" },
        { id: 32, name: "UPSEE Pharmacy" },
        { id: 33, name: "MHT CET Pharmacy" },
        { id: 34, name: "OJEE Pharmacy" },
        { id: 35, name: "KEAM Pharmacy" },
        { id: 36, name: "Assam CEE Pharmacy" },
        { id: 37, name: "TS EAMCET Pharmacy" },
        { id: 38, name: "WBJEE Pharmacy" },
      ],
    },
    {
      title: "University Exams",
      items: [
        { id: 39, name: "AIIMS Pharmacy" },
        { id: 40, name: "Jamia Millia Islamia Pharmacy" },
        { id: 41, name: "BHU BPharm" },
        { id: 42, name: "Manipal University Pharmacy" },
        { id: 43, name: "Lovely Professional University" },
        { id: 44, name: "Amity University Pharmacy" },
        { id: 45, name: "SRTMU Pharmacy" },
        { id: 46, name: "UPTU Pharmacy" },
      ],
    },
  ];
  
  const HotelManagement = [
    {
      title: "Popular Exams",
      items: [
        { id: 47, name: "NCHM JEE" },
        { id: 48, name: "IHM Entrance" },
        { id: 49, name: "AIMA UGAT" },
        { id: 50, name: "MIT ID Design" },
        { id: 51, name: "NIMS Hyderabad" },
        { id: 52, name: "UPES Hotel Management" },
        { id: 53, name: "IIHM E-CHAT" },
        { id: 54, name: "Welcomgroup Graduate" },
        { id: 55, name: "IHM Pusa Entrance" },
        { id: 56, name: "MAHE Manipal" },
      ],
    },
    {
      title: "University Exams",
      items: [
        { id: 57, name: "NCHM JEE 2025" },
        { id: 58, name: "IHM Delhi" },
        { id: 59, name: "AIMA UGAT 2025" },
        { id: 60, name: "UPES Dehradun" },
        { id: 61, name: "IIHM Kolkata" },
        { id: 62, name: "MIT Pune" },
        { id: 63, name: "Amity University" },
        { id: 64, name: "WGSHA Manipal" },
      ],
    },
  ];
  
  const Education = [
    {
      title: "Popular Exams",
      items: [
        { id: 1, name: "CTET" },
        { id: 2, name: "TET" },
        { id: 3, name: "NTSE" },
        { id: 4, name: "GSET" },
        { id: 5, name: "SET" },
        { id: 6, name: "UGC NET" },
        { id: 7, name: "MEd Entrance" },
        { id: 8, name: "UPTET" },
        { id: 9, name: "BEd Entrance" },
        { id: 10, name: "SLET" },
      ],
    },
    {
      title: "University Exams",
      items: [
        { id: 11, name: "IGNOU MEd" },
        { id: 12, name: "DU BEd Entrance" },
        { id: 13, name: "Jamia BEd" },
        { id: 14, name: "Banaras Hindu University" },
        { id: 15, name: "Tata Institute of Social Sciences" },
        { id: 16, name: "JNU MEd" },
        { id: 17, name: "HCU Hyderabad" },
        { id: 18, name: "Annamalai University" },
      ],
    },
    {
      title: "Popular Locations",
      items: [
        { id: 19, name: "Education Colleges Delhi" },
        { id: 20, name: "Education Colleges Mumbai" },
        { id: 21, name: "Education Colleges Pune" },
        { id: 22, name: "Education Colleges Bangalore" },
        { id: 23, name: "Education Colleges Jaipur" },
        { id: 24, name: "Education Colleges Kolkata" },
        { id: 25, name: "Education Colleges Ahmedabad" },
        { id: 26, name: "Education Colleges Lucknow" },
        { id: 27, name: "Education Colleges Chennai" },
        { id: 28, name: "Education Colleges Noida" },
      ],
    },
    {
      title: "Popular Courses",
      items: [
        { id: 29, name: "BEd" },
        { id: 30, name: "MEd" },
        { id: 31, name: "D.El.Ed" },
        { id: 32, name: "BA Education" },
        { id: 33, name: "MA Education" },
        { id: 34, name: "PhD Education" },
        { id: 35, name: "Teacher Training" },
        { id: 36, name: "Early Childhood Education" },
        { id: 37, name: "Special Education" },
        { id: 38, name: "Education Leadership" },
      ],
    },
    {
      title: "Popular Colleges",
      items: [
        { id: 39, name: "IGNOU" },
        { id: 40, name: "University of Delhi" },
        { id: 41, name: "Tata Institute" },
        { id: 42, name: "JNU" },
        { id: 43, name: "Banaras Hindu University" },
        { id: 44, name: "Annamalai University" },
        { id: 45, name: "Amity University" },
        { id: 46, name: "Jamia Millia Islamia" },
        { id: 47, name: "HCU Hyderabad" },
        { id: 48, name: "BHU Varanasi" },
      ],
    },
    {
      title: "Our Recommended Colleges",
      items: [
        { id: 49, name: "IGNOU" },
        { id: 50, name: "University of Delhi" },
        { id: 51, name: "Tata Institute" },
        { id: 52, name: "JNU" },
        { id: 53, name: "Banaras Hindu University" },
        { id: 54, name: "Annamalai University" },
        { id: 55, name: "Amity University" },
        { id: 56, name: "Jamia Millia Islamia" },
        { id: 57, name: "HCU Hyderabad" },
        { id: 58, name: "BHU Varanasi" },
      ],
    },
  ];


  const streams = [
    { name: "Engineering", value: Engineering },
    { name: "Medical", value:Medical  },
    { name: "Commerce", value:Commerce },
    { name: "Arts", value:Arts },
    { name: "Law", value:Law },
    { name: "Management", value: Management },
    { name: "Design", value: Design },
    { name: "Pharmacy", value:Pharmacy },
    { name: "Hotel Management", value: HotelManagement },
    { name: "Education", value: Education },
  ];
  
  
  const [active,setActive] = useState(0)
  const [activeDetails,setActiveDetails] = useState([...streams[0].value])

  useEffect(() => {
    setActiveDetails([...streams[active].value]);
  }, [active]);
  
  return (
    <div className=" w-full bg-white">
      <div className="flex gap-3  ">
        <div className="flex flex-col bg-slate-100 h-[500px] w-[17%] pl-3 max-h-[75dvh] overflow-auto">
          {streams.map((item, index) => (
            <div
              key={index}
              onMouseEnter={()=>setActive(index)}
              onClick={()=>setActive(index)}
              className={`py-1 text-sm text-[var(--active-color)] cursor-pointer ${active === index  && 'font-semibold cursor-default underline'}  hover:font-semibold hover:underline  `}
            >
              {item.name}
            </div>
          ))}
        </div>
        <DropDownContent object={Engineering}/>
      </div>
    </div>
  );
};

export default MegaDrop;
