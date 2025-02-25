"use client";

import useAppStore from "@/Store/useAppStore";
import { useEffect, useState } from "react";
import { FaListUl } from "react-icons/fa6";
import { IoGridOutline } from "react-icons/io5";
import ExamListingCard from "../ExamListingCard";
import ShortFilter from "../MajorComponents/ShortFilter";
import SearchDropdown from "../test/SearchDropdown";

const ExamCardsFilled = () => {
  const competitiveExams = [
    {
      id: 1,
      isOnline: true,
      logoSrc: "/exams/jee-main-logo.png",
      subject: "JEE Main",
      description:
        "Joint Entrance Examination (JEE) Main is one of the most prestigious engineering entrance exams in India. It is conducted for admission to undergraduate engineering programs such as B.E., B.Tech, and B.Arch in institutions like NITs, IIITs, and other centrally funded technical institutes. The exam tests candidates on Physics, Chemistry, and Mathematics. It also serves as a qualifying exam for JEE Advanced, which is required for admission to IITs.",
      examDate: "2025-04-08",
      applicationDate: "2025-01-15",
    },
    {
      id: 2,
      isOnline: true,
      logoSrc: "/exams/neet-logo.png",
      subject: "NEET",
      description:
        "The National Eligibility cum Entrance Test (NEET) is the premier medical entrance exam in India, designed for admission to undergraduate medical programs like MBBS, BDS, and other allied courses. The exam covers subjects such as Physics, Chemistry, and Biology, and is mandatory for anyone aspiring to study medicine in India. It is also recognized by many universities abroad for medical studies.",
      examDate: "2025-05-05",
      applicationDate: "2025-02-28",
    },
    {
      id: 3,
      isOnline: false,
      logoSrc: "/exams/cat-logo.png",
      subject: "CAT",
      description:
        "The Common Admission Test (CAT) is India's leading management entrance exam, required for admission to MBA and PGDM programs in prestigious institutions such as the IIMs. The exam evaluates candidates on Quantitative Ability, Data Interpretation, Logical Reasoning, and Verbal Ability. It is highly competitive and a gateway to lucrative career opportunities in business and management.",
      examDate: "2025-11-24",
      applicationDate: "2025-08-31",
    },
    {
      id: 4,
      isOnline: true,
      logoSrc: "/exams/gate-logo.png",
      subject: "GATE",
      description:
        "The Graduate Aptitude Test in Engineering (GATE) is a national-level exam conducted for admission to postgraduate programs in engineering and technology. It is also widely recognized for recruitment in Public Sector Undertakings (PSUs). The exam covers a wide range of engineering subjects and is an essential credential for those pursuing advanced education or careers in research and development.",
      examDate: "2025-02-10",
      applicationDate: "2024-09-30",
    },
    {
      id: 5,
      isOnline: false,
      logoSrc: "/exams/upsc-logo.png",
      subject: "UPSC Civil Services",
      description:
        "The Union Public Service Commission (UPSC) Civil Services Examination is one of the toughest and most prestigious exams in India. It is conducted to recruit candidates for various administrative services like IAS, IPS, and IFS. The exam consists of three stages: Preliminary, Mains, and Interview. It tests candidates' knowledge, analytical skills, and decision-making abilities across diverse subjects, including History, Geography, Polity, and Current Affairs.",
      examDate: "2025-06-02",
      applicationDate: "2025-02-15",
    },
    {
      id: 6,
      isOnline: true,
      logoSrc: "/exams/sat-logo.png",
      subject: "SAT",
      description:
        "The Scholastic Assessment Test (SAT) is a standardized test widely used for college admissions in the United States and other countries. It evaluates candidates on their proficiency in Math, Evidence-Based Reading, and Writing. The SAT is a critical component for students aspiring to study abroad, as it reflects their academic readiness and ability to succeed in undergraduate programs.",
      examDate: "2025-03-16",
      applicationDate: "2025-01-10",
    },
    {
      id: 7,
      isOnline: true,
      logoSrc: "/exams/toefl-logo.png",
      subject: "TOEFL",
      description:
        "The Test of English as a Foreign Language (TOEFL) is a standardized test that measures the English language proficiency of non-native speakers. It is widely accepted by universities and institutions worldwide as proof of language proficiency for academic purposes. The test assesses reading, writing, listening, and speaking skills, making it essential for students planning to study, work, or migrate abroad.",
      examDate: "2025-07-25",
      applicationDate: "2025-06-01",
    },
    {
      id: 8,
      isOnline: false,
      logoSrc: "/exams/nda-logo.png",
      subject: "NDA",
      description:
        "The National Defence Academy (NDA) exam is conducted by the UPSC for admission to the Army, Navy, and Air Force wings of the NDA and the Indian Naval Academy. The exam tests candidates on Mathematics and General Ability, and it is the first step for those aspiring to serve in India's armed forces. Candidates who pass the exam undergo rigorous training to become officers in the Indian Armed Forces.",
      examDate: "2025-09-10",
      applicationDate: "2025-05-20",
    },
    {
      id: 9,
      isOnline: false,
      logoSrc: "/exams/ssc-logo.png",
      subject: "SSC CGL",
      description:
        "The Staff Selection Commission Combined Graduate Level (SSC CGL) exam is conducted for recruitment to various Group B and Group C posts in government departments and ministries. The exam consists of multiple tiers, assessing candidates on Quantitative Aptitude, General Awareness, English Comprehension, and Reasoning. It offers a stable and prestigious career in the government sector.",
      examDate: "2025-08-12",
      applicationDate: "2025-03-15",
    },
    {
      id: 10,
      isOnline: true,
      logoSrc: "/exams/ielts-logo.png",
      subject: "IELTS",
      description:
        "The International English Language Testing System (IELTS) is a globally recognized test of English language proficiency. It is designed for those who want to study, work, or migrate to English-speaking countries. The test evaluates candidates' abilities in listening, reading, writing, and speaking, and is accepted by thousands of institutions worldwide, including universities, employers, and immigration authorities.",
      examDate: "2025-06-18",
      applicationDate: "2025-05-05",
    },
  ];

  const { fetchExams, toggleEmptyExams, exams } = useAppStore();

  useEffect(() => {
    if (exams.length === 0) {
      fetchExams();
    }
  }, []);

  const [isGridMode, setIsGridMode] = useState(false);

  return (
    <>
      <div className="flex mb-3 sticky z-10 top-[93px] bg-gradient-to-bl from-[#ececff] to-[#d7f7d7]  py-2 gap-2">
        <div className="text-2xl hidden md:flex bg-white text-[var(--active-color)] rounded-md gap-2 items-center justify-center">
          <div
            onClick={() => setIsGridMode(false)}
            className={`p-2 cursor-pointer ${
              !isGridMode && "bg-[var(--active-color)] text-white"
            } rounded-md`}
          >
            <FaListUl />
          </div>
          <div
            onClick={() => setIsGridMode(true)}
            className={`p-2 cursor-pointer ${
              isGridMode && "bg-[var(--active-color)] text-white"
            } rounded-md`}
          >
            <IoGridOutline />
          </div>
        </div>
        <div className="flex-1">
          <SearchDropdown
            //  items={indianColleges}
            page={"exam"}
          />
          {/* <div className="flex gap-2  text-xs font-semibold text-[var(--active-color)] mt-1 px-2 ">
            <button className="hover:underline">JeeMain</button>
            <button className="hover:underline">NEET</button>
            <button className="hover:underline">CAT</button>
            <button className="hover:underline">GATE</button>
            <button className="hover:underline">JEE Advanced</button>
          </div> */}
        </div>

        <span className=" hidden md:block">
          <ShortFilter />
        </span>
      </div>
      <div className={`grid ${isGridMode && "grid-cols-2"} gap-3 mt-3`}>
        {exams.map((exam, index) => (
          <ExamListingCard key={index} object={exam} gridMode={isGridMode} />
        ))}
      </div>
      {/* load more button */}
      {/* <div className="flex justify-center mt-5 my-4">
        <button className="py-2 px-3  whitespace-nowrap text-xs  border border-[var(--active-color)] text-[var(--active-color)] hover:text-white hover:bg-[var(--active-color)] hover:shadow-lg hover:shadow-[var(--active-color)] font-raleway font-semibold rounded-lg transition-all duration-200 ease-in-out capitalize ">
          Load More Exmas
        </button>
      </div> */}
    </>
  );
};

export default ExamCardsFilled;
