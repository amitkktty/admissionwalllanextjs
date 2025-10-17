"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";

import useAppStore from "@/Store/useAppStore";
import { useState } from "react";
import { FaSearch } from "react-icons/fa";



const faquestionsAnwer = [
  {
    id: 1,
    question: {
      text: "What are the eligibility criteria for admission?",
      date: "2024-08-15",
    },
    answers: [
      {
        id: 2,
        questionId: 1,
        user: "Admission Wala Team",
        text: "Eligibility criteria vary by program. Generally, it includes minimum academic qualifications, entrance exam scores, and specific subject requirements. Some programs may also require interviews, letters of recommendation, and relevant work experience. International students might have additional requirements such as language proficiency tests like IELTS or TOEFL. In some cases, students may also be required to submit a statement of purpose explaining their academic goals and career aspirations. It is always advisable to check the specific program details on our official website to ensure you meet all the necessary requirements and submit the necessary documents before the deadline to avoid disqualification.",
        date: "2024-08-16",
        answers: [],
      },
    ],
  },
  {
    id: 2,
    question: {
      text: "When does the application cycle start?",
      date: "2024-07-30",
    },
    answers: [
      {
        id: 3,
        questionId: 2,
        user: "Admission Wala Team",
        text: "The application cycle usually starts in March. However, specific programs and universities may have varying timelines. Some institutions open their applications as early as January, while others might begin in April or May. It is crucial to keep track of deadlines, as late applications may not be accepted. Students should also be aware of priority deadlines, which can increase their chances of securing scholarships and housing options. Additionally, some universities offer rolling admissions, which means applications are reviewed as they are received, and spots fill up quickly. Always refer to the official admissions page for the most accurate and up-to-date information regarding deadlines, document submission, and other essential details.",
        date: "2024-07-31",
        answers: [],
      },
    ],
  },
  {
    id: 3,
    question: {
      text: "How can I apply for financial aid?",
      date: "2024-09-10",
    },
    answers: [
      {
        id: 4,
        questionId: 3,
        user: "Admission Wala Team",
        text: "Applying for financial aid involves several steps. First, students need to check their eligibility for scholarships, grants, or need-based assistance. Many universities require applicants to fill out financial aid forms such as the FAFSA (for U.S. students) or similar national aid applications. In addition to university-funded aid, there are external scholarships from government agencies, private organizations, and NGOs that students can apply for. Required documents typically include income proof, academic transcripts, and personal statements explaining financial needs. Some institutions also offer work-study programs, which allow students to earn money while studying. It is recommended to apply early and check for eligibility criteria on the official financial aid website to maximize available funding opportunities.",
        date: "2024-09-11",
        answers: [],
      },
    ],
  },
  {
    id: 4,
    question: {
      text: "What documents are required for admission?",
      date: "2024-10-05",
    },
    answers: [
      {
        id: 5,
        questionId: 4,
        user: "Admission Wala Team",
        text: "The required documents for admission typically include academic transcripts from previous institutions, proof of identity such as a passport or national ID card, entrance exam scores (if applicable), and letters of recommendation from teachers or employers. Some universities also require a statement of purpose, which outlines the applicant's academic and career goals. For international students, additional documents such as visa information, proof of English proficiency (IELTS, TOEFL, or equivalent), and financial proof showing the ability to cover tuition and living expenses may be necessary. Certain programs, especially in creative or technical fields, may require a portfolio or sample work submissions. Ensure that all documents are properly scanned, labeled, and uploaded in the correct format to avoid application delays. Missing or incorrect documents can lead to application rejection, so double-checking requirements with the admissions office is highly recommended.",
        date: "2024-10-06",
        answers: [],
      },
    ],
  },
  {
    id: 1,
    question: {
      text: "What are the eligibility criteria for admission?",
      date: "2024-08-15",
    },
    answers: [
      {
        id: 2,
        questionId: 1,
        user: "Admission Wala Team",
        text: "Eligibility criteria vary by program. Generally, it includes minimum academic qualifications, entrance exam scores, and specific subject requirements. Some programs may also require interviews, letters of recommendation, and relevant work experience. International students might have additional requirements such as language proficiency tests like IELTS or TOEFL. In some cases, students may also be required to submit a statement of purpose explaining their academic goals and career aspirations. It is always advisable to check the specific program details on our official website to ensure you meet all the necessary requirements and submit the necessary documents before the deadline to avoid disqualification.",
        date: "2024-08-16",
        answers: [],
      },
    ],
  },
  {
    id: 2,
    question: {
      text: "When does the application cycle start?",
      date: "2024-07-30",
    },
    answers: [
      {
        id: 3,
        questionId: 2,
        user: "Admission Wala Team",
        text: "The application cycle usually starts in March. However, specific programs and universities may have varying timelines. Some institutions open their applications as early as January, while others might begin in April or May. It is crucial to keep track of deadlines, as late applications may not be accepted. Students should also be aware of priority deadlines, which can increase their chances of securing scholarships and housing options. Additionally, some universities offer rolling admissions, which means applications are reviewed as they are received, and spots fill up quickly. Always refer to the official admissions page for the most accurate and up-to-date information regarding deadlines, document submission, and other essential details.",
        date: "2024-07-31",
        answers: [],
      },
    ],
  },
  {
    id: 3,
    question: {
      text: "How can I apply for financial aid?",
      date: "2024-09-10",
    },
    answers: [
      {
        id: 4,
        questionId: 3,
        user: "Admission Wala Team",
        text: "Applying for financial aid involves several steps. First, students need to check their eligibility for scholarships, grants, or need-based assistance. Many universities require applicants to fill out financial aid forms such as the FAFSA (for U.S. students) or similar national aid applications. In addition to university-funded aid, there are external scholarships from government agencies, private organizations, and NGOs that students can apply for. Required documents typically include income proof, academic transcripts, and personal statements explaining financial needs. Some institutions also offer work-study programs, which allow students to earn money while studying. It is recommended to apply early and check for eligibility criteria on the official financial aid website to maximize available funding opportunities.",
        date: "2024-09-11",
        answers: [],
      },
    ],
  },
  {
    id: 4,
    question: {
      text: "What documents are required for admission?",
      date: "2024-10-05",
    },
    answers: [
      {
        id: 5,
        questionId: 4,
        user: "Admission Wala Team",
        text: "The required documents for admission typically include academic transcripts from previous institutions, proof of identity such as a passport or national ID card, entrance exam scores (if applicable), and letters of recommendation from teachers or employers. Some universities also require a statement of purpose, which outlines the applicant's academic and career goals. For international students, additional documents such as visa information, proof of English proficiency (IELTS, TOEFL, or equivalent), and financial proof showing the ability to cover tuition and living expenses may be necessary. Certain programs, especially in creative or technical fields, may require a portfolio or sample work submissions. Ensure that all documents are properly scanned, labeled, and uploaded in the correct format to avoid application delays. Missing or incorrect documents can lead to application rejection, so double-checking requirements with the admissions office is highly recommended.",
        date: "2024-10-06",
        answers: [],
      },
    ],
  },
  {
    id: 1,
    question: {
      text: "What are the eligibility criteria for admission?",
      date: "2024-08-15",
    },
    answers: [
      {
        id: 2,
        questionId: 1,
        user: "Admission Wala Team",
        text: "Eligibility criteria vary by program. Generally, it includes minimum academic qualifications, entrance exam scores, and specific subject requirements. Some programs may also require interviews, letters of recommendation, and relevant work experience. International students might have additional requirements such as language proficiency tests like IELTS or TOEFL. In some cases, students may also be required to submit a statement of purpose explaining their academic goals and career aspirations. It is always advisable to check the specific program details on our official website to ensure you meet all the necessary requirements and submit the necessary documents before the deadline to avoid disqualification.",
        date: "2024-08-16",
        answers: [],
      },
    ],
  },
  {
    id: 2,
    question: {
      text: "When does the application cycle start?",
      date: "2024-07-30",
    },
    answers: [
      {
        id: 3,
        questionId: 2,
        user: "Admission Wala Team",
        text: "The application cycle usually starts in March. However, specific programs and universities may have varying timelines. Some institutions open their applications as early as January, while others might begin in April or May. It is crucial to keep track of deadlines, as late applications may not be accepted. Students should also be aware of priority deadlines, which can increase their chances of securing scholarships and housing options. Additionally, some universities offer rolling admissions, which means applications are reviewed as they are received, and spots fill up quickly. Always refer to the official admissions page for the most accurate and up-to-date information regarding deadlines, document submission, and other essential details.",
        date: "2024-07-31",
        answers: [],
      },
    ],
  },
  {
    id: 3,
    question: {
      text: "How can I apply for financial aid?",
      date: "2024-09-10",
    },
    answers: [
      {
        id: 4,
        questionId: 3,
        user: "Admission Wala Team",
        text: "Applying for financial aid involves several steps. First, students need to check their eligibility for scholarships, grants, or need-based assistance. Many universities require applicants to fill out financial aid forms such as the FAFSA (for U.S. students) or similar national aid applications. In addition to university-funded aid, there are external scholarships from government agencies, private organizations, and NGOs that students can apply for. Required documents typically include income proof, academic transcripts, and personal statements explaining financial needs. Some institutions also offer work-study programs, which allow students to earn money while studying. It is recommended to apply early and check for eligibility criteria on the official financial aid website to maximize available funding opportunities.",
        date: "2024-09-11",
        answers: [],
      },
    ],
  },
  {
    id: 4,
    question: {
      text: "What documents are required for admission?",
      date: "2024-10-05",
    },
    answers: [
      {
        id: 5,
        questionId: 4,
        user: "Admission Wala Team",
        text: "The required documents for admission typically include academic transcripts from previous institutions, proof of identity such as a passport or national ID card, entrance exam scores (if applicable), and letters of recommendation from teachers or employers. Some universities also require a statement of purpose, which outlines the applicant's academic and career goals. For international students, additional documents such as visa information, proof of English proficiency (IELTS, TOEFL, or equivalent), and financial proof showing the ability to cover tuition and living expenses may be necessary. Certain programs, especially in creative or technical fields, may require a portfolio or sample work submissions. Ensure that all documents are properly scanned, labeled, and uploaded in the correct format to avoid application delays. Missing or incorrect documents can lead to application rejection, so double-checking requirements with the admissions office is highly recommended.",
        date: "2024-10-06",
        answers: [],
      },
    ],
  },
  {
    id: 1,
    question: {
      text: "What are the eligibility criteria for admission?",
      date: "2024-08-15",
    },
    answers: [
      {
        id: 2,
        questionId: 1,
        user: "Admission Wala Team",
        text: "Eligibility criteria vary by program. Generally, it includes minimum academic qualifications, entrance exam scores, and specific subject requirements. Some programs may also require interviews, letters of recommendation, and relevant work experience. International students might have additional requirements such as language proficiency tests like IELTS or TOEFL. In some cases, students may also be required to submit a statement of purpose explaining their academic goals and career aspirations. It is always advisable to check the specific program details on our official website to ensure you meet all the necessary requirements and submit the necessary documents before the deadline to avoid disqualification.",
        date: "2024-08-16",
        answers: [],
      },
    ],
  },
  {
    id: 2,
    question: {
      text: "When does the application cycle start?",
      date: "2024-07-30",
    },
    answers: [
      {
        id: 3,
        questionId: 2,
        user: "Admission Wala Team",
        text: "The application cycle usually starts in March. However, specific programs and universities may have varying timelines. Some institutions open their applications as early as January, while others might begin in April or May. It is crucial to keep track of deadlines, as late applications may not be accepted. Students should also be aware of priority deadlines, which can increase their chances of securing scholarships and housing options. Additionally, some universities offer rolling admissions, which means applications are reviewed as they are received, and spots fill up quickly. Always refer to the official admissions page for the most accurate and up-to-date information regarding deadlines, document submission, and other essential details.",
        date: "2024-07-31",
        answers: [],
      },
    ],
  },
  {
    id: 3,
    question: {
      text: "How can I apply for financial aid?",
      date: "2024-09-10",
    },
    answers: [
      {
        id: 4,
        questionId: 3,
        user: "Admission Wala Team",
        text: "Applying for financial aid involves several steps. First, students need to check their eligibility for scholarships, grants, or need-based assistance. Many universities require applicants to fill out financial aid forms such as the FAFSA (for U.S. students) or similar national aid applications. In addition to university-funded aid, there are external scholarships from government agencies, private organizations, and NGOs that students can apply for. Required documents typically include income proof, academic transcripts, and personal statements explaining financial needs. Some institutions also offer work-study programs, which allow students to earn money while studying. It is recommended to apply early and check for eligibility criteria on the official financial aid website to maximize available funding opportunities.",
        date: "2024-09-11",
        answers: [],
      },
    ],
  },
  {
    id: 4,
    question: {
      text: "What documents are required for admission?",
      date: "2024-10-05",
    },
    answers: [
      {
        id: 5,
        questionId: 4,
        user: "Admission Wala Team",
        text: "The required documents for admission typically include academic transcripts from previous institutions, proof of identity such as a passport or national ID card, entrance exam scores (if applicable), and letters of recommendation from teachers or employers. Some universities also require a statement of purpose, which outlines the applicant's academic and career goals. For international students, additional documents such as visa information, proof of English proficiency (IELTS, TOEFL, or equivalent), and financial proof showing the ability to cover tuition and living expenses may be necessary. Certain programs, especially in creative or technical fields, may require a portfolio or sample work submissions. Ensure that all documents are properly scanned, labeled, and uploaded in the correct format to avoid application delays. Missing or incorrect documents can lead to application rejection, so double-checking requirements with the admissions office is highly recommended.",
        date: "2024-10-06",
        answers: [],
      },
    ],
  },
  {
    id: 1,
    question: {
      text: "What are the eligibility criteria for admission?",
      date: "2024-08-15",
    },
    answers: [
      {
        id: 2,
        questionId: 1,
        user: "Admission Wala Team",
        text: "Eligibility criteria vary by program. Generally, it includes minimum academic qualifications, entrance exam scores, and specific subject requirements. Some programs may also require interviews, letters of recommendation, and relevant work experience. International students might have additional requirements such as language proficiency tests like IELTS or TOEFL. In some cases, students may also be required to submit a statement of purpose explaining their academic goals and career aspirations. It is always advisable to check the specific program details on our official website to ensure you meet all the necessary requirements and submit the necessary documents before the deadline to avoid disqualification.",
        date: "2024-08-16",
        answers: [],
      },
    ],
  },
  {
    id: 2,
    question: {
      text: "When does the application cycle start?",
      date: "2024-07-30",
    },
    answers: [
      {
        id: 3,
        questionId: 2,
        user: "Admission Wala Team",
        text: "The application cycle usually starts in March. However, specific programs and universities may have varying timelines. Some institutions open their applications as early as January, while others might begin in April or May. It is crucial to keep track of deadlines, as late applications may not be accepted. Students should also be aware of priority deadlines, which can increase their chances of securing scholarships and housing options. Additionally, some universities offer rolling admissions, which means applications are reviewed as they are received, and spots fill up quickly. Always refer to the official admissions page for the most accurate and up-to-date information regarding deadlines, document submission, and other essential details.",
        date: "2024-07-31",
        answers: [],
      },
    ],
  },
  {
    id: 3,
    question: {
      text: "How can I apply for financial aid?",
      date: "2024-09-10",
    },
    answers: [
      {
        id: 4,
        questionId: 3,
        user: "Admission Wala Team",
        text: "Applying for financial aid involves several steps. First, students need to check their eligibility for scholarships, grants, or need-based assistance. Many universities require applicants to fill out financial aid forms such as the FAFSA (for U.S. students) or similar national aid applications. In addition to university-funded aid, there are external scholarships from government agencies, private organizations, and NGOs that students can apply for. Required documents typically include income proof, academic transcripts, and personal statements explaining financial needs. Some institutions also offer work-study programs, which allow students to earn money while studying. It is recommended to apply early and check for eligibility criteria on the official financial aid website to maximize available funding opportunities.",
        date: "2024-09-11",
        answers: [],
      },
    ],
  },
  {
    id: 4,
    question: {
      text: "What documents are required for admission?",
      date: "2024-10-05",
    },
    answers: [
      {
        id: 5,
        questionId: 4,
        user: "Admission Wala Team",
        text: "The required documents for admission typically include academic transcripts from previous institutions, proof of identity such as a passport or national ID card, entrance exam scores (if applicable), and letters of recommendation from teachers or employers. Some universities also require a statement of purpose, which outlines the applicant's academic and career goals. For international students, additional documents such as visa information, proof of English proficiency (IELTS, TOEFL, or equivalent), and financial proof showing the ability to cover tuition and living expenses may be necessary. Certain programs, especially in creative or technical fields, may require a portfolio or sample work submissions. Ensure that all documents are properly scanned, labeled, and uploaded in the correct format to avoid application delays. Missing or incorrect documents can lead to application rejection, so double-checking requirements with the admissions office is highly recommended.",
        date: "2024-10-06",
        answers: [],
      },
    ],
  },
];

const Faq = ({ searchParams }) => {
  const questionWithId =
    searchParams.id && searchParams.id.includes("-")
      ? searchParams.id.split("-")
      : [null, null];

  const { isUserLoggedIn } = useAppStore();
  const myQuestionId = searchParams.myQuestionId;

  const questionID = questionWithId[0];
  const searchQuestion = questionWithId[1];

  const [search, setSearch] = useState(searchQuestion || "");

  // Function to highlight the matched search text
  const highlightText = (text) => {
    if (!search) return text; // If no search query, return the text as is
    const regex = new RegExp(`(${search})`, "gi"); // Case-insensitive match
    return text.replace(
      regex,
      `<span class="bg-yellow-300 text-black font-bold">$1</span>`
    );
  };

  // Filter FAQs based on the search query
  const filteredFaqs = faquestionsAnwer.filter((faq) =>
    faq.question.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div
        className={
          !search && "w-full h-[43vh] md:h-[73dvh] md:max-h-[641px] relative"
        }
      >
        {!search && (
          <>
            <img
              src="/Others/faq-hero.png"
              alt="faq-hero"
              className=" absolute size-full top-0 left-0 object-cover"
            />
            <div className=" absolute size-full top-0 left-0 bg-[#00000095] md:bg-[#00000055]"></div>
          </>
        )}
        <div className={!search && " absolute size-full top-0 left-0"}>
          <div className=" flex flex-col justify-center items-center h-full w-full px-2 max-w-[900px] mx-auto">
            {!search && (
              <>
                <h3 className="md:text-5xl text-4xl mb-3 md:mb-0 font-bold text-white text-center">
                  Admission Wala
                </h3>
                <p className="text-white text-sm md:px-7 text-center mb-3">
                  Find answers to common questions about our services,
                  admissions process, fees, eligibility, deadlines, and more in
                  our FAQ section. Get the information you need quickly and
                  easily.
                </p>
              </>
            )}
            <div
              data-aos="fade-down"
              className={`bg-white ${
                search ? "w-full my-5" : "max-w-[700px]"
              } relative rounded-full  focus:border pl-5  cursor-pointer flex w-full items-center mx-3 md:mx-0 text-black`}
            >
              <FaSearch className="text-[var(--muted-color)] mr-2" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                type="search"
                placeholder="Search for, questions and answers ......"
                className="w-[65%] md:w-full h-12   bg-transparent border-none outline-none  cursor-pointer "
              />
              <button className="bg-[var(--light-color)] absolute px-4 rounded-r-full text-sm h-full  top-0 right-0 text-[var(--active-color)] font-semibold">
                Search
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="both-side-padding mx-auto !container">
        {myQuestionId !== undefined && isUserLoggedIn && (
          <div className="bg-white px-2 py-3 rounded-md my-5">
            <h3 className="text-xl font-semibold text-[var(--active-color)] ">
              My Asked Question{" "}
            </h3>

            <div className="px-4 mt-2">
              <p className=" font-semibold capitalize ">
                {
                  <span
                    dangerouslySetInnerHTML={{
                      __html: highlightText(searchQuestion),
                    }}
                  />
                }
              </p>
              <p className=" text-sm text-[var(--muted-color)]">2025-02-20</p>
            </div>
          </div>
        )}

        {!search && (
          <>
            <h2 className="text-2xl font-bold my-5">How Can We Help You?</h2>
            <div
              data-aos="fade-up"
              className="grid grid-cols-2 my-5 bg-white rounded-md overflow-hidden md:grid-cols-4 border divide-y divide-x"
            >
              <Link
                data-aos="fade-right"
                data-aos-delay="100"
                href={"/colleges"}
                className="flex hover:bg-[var(--college-card-bg-color)] cursor-pointer justify-center items-center flex-col p-5 md:p-8 "
              >
                <img
                  src="/Others/communication.png"
                  alt="counselling"
                  className="md:h-20 h-16 "
                />

                <p className="uppercase font-semibold text-sm mt-2  text-[var(--muted-color)]">
                  Counselling
                </p>
              </Link>
              <Link
                data-aos="fade-right"
                data-aos-delay="200"
                href={"/courses"}
                className="flex hover:bg-[var(--college-card-bg-color)] cursor-pointer justify-center items-center flex-col p-5 md:p-8 "
              >
                <img
                  src="/Others/exam1.png"
                  alt="exam"
                  className="md:h-20 h-16 "
                />

                <p className="uppercase font-semibold text-sm mt-2  text-[var(--muted-color)]">
                  Exams
                </p>
              </Link>
              <Link
                data-aos="fade-right"
                data-aos-delay="300"
                href={"/exams"}
                className="flex hover:bg-[var(--college-card-bg-color)] cursor-pointer justify-center items-center flex-col p-5 md:p-8 "
              >
                <img
                  src="/Others/admission.png"
                  alt="admission"
                  className="md:h-20 h-16 "
                />

                <p className="uppercase font-semibold text-sm mt-2  text-[var(--muted-color)]">
                  Admission
                </p>
              </Link>
              <Link
                data-aos="fade-right"
                data-aos-delay="400"
                href={"/"}
                className="flex hover:bg-[var(--college-card-bg-color)] cursor-pointer justify-center items-center flex-col p-5 md:p-8 "
              >
                <img
                  src="/Others/medical-result.png"
                  alt="results"
                  className="md:h-20 h-16 "
                />

                <p className="uppercase font-semibold text-sm mt-2  text-[var(--muted-color)]">
                  Results
                </p>
              </Link>
              <Link
                data-aos="fade-right"
                data-aos-delay="100"
                href={"/colleges"}
                className="flex hover:bg-[var(--college-card-bg-color)] cursor-pointer justify-center items-center flex-col p-5 md:p-8 "
              >
                <img
                  src="/Others/campus.png"
                  alt="campus"
                  className="md:h-20 h-16 "
                />

                <p className="uppercase font-semibold text-sm mt-2  text-[var(--muted-color)]">
                  Campus
                </p>
              </Link>
              <Link
                data-aos="fade-right"
                data-aos-delay="200"
                href={"/courses"}
                className="flex hover:bg-[var(--college-card-bg-color)] cursor-pointer justify-center items-center flex-col p-5 md:p-8 "
              >
                <img
                  src="/Others/placement.png"
                  alt="placement"
                  className="md:h-20 h-16 "
                />

                <p className="uppercase font-semibold text-sm mt-2  text-[var(--muted-color)]">
                  Placement
                </p>
              </Link>
              <Link
                data-aos="fade-right"
                data-aos-delay="300"
                href={"/exams"}
                className="flex hover:bg-[var(--college-card-bg-color)] cursor-pointer justify-center items-center flex-col p-5 md:p-8 "
              >
                <img
                  src="/Others/job.png"
                  alt="job-search"
                  className="md:h-20 h-16 "
                />

                <p className="uppercase font-semibold text-sm mt-2  text-[var(--muted-color)]">
                  Jop/Search
                </p>
              </Link>
              <Link
                data-aos="fade-right"
                data-aos-delay="400"
                href={"/"}
                className="flex hover:bg-[var(--college-card-bg-color)] cursor-pointer justify-center items-center flex-col p-5 md:p-8 "
              >
                <img
                  src="/Others/what.png"
                  alt="other"
                  className="md:h-20 h-16 "
                />

                <p className="uppercase font-semibold text-sm mt-2  text-[var(--muted-color)]">
                  Others
                </p>
              </Link>
            </div>

            <h2 className="text-2xl font-bold my-5">
              Frequently Asked Questions
            </h2>
          </>
        )}
        <div className="mx-auto">
          <Accordion type="single" defaultValue="faq-0" collapsible>
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq, index) => (
                <AccordionItem
                  className="bg-white px-2 rounded-md mb-3"
                  key={index}
                  value={`faq-${index}`}
                >
                  <AccordionTrigger>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: highlightText(faq.question.text),
                      }}
                    />
                  </AccordionTrigger>
                  <AccordionContent>
                    {faq.answers.map((answer) => (
                      <div key={answer.id}>
                        <p className="text-sm text-[var(--active-color)] font-semibold">
                          {answer.user}
                        </p>
                        <p
                          className="text-[var(--muted-color)]"
                          dangerouslySetInnerHTML={{
                            __html: highlightText(answer.text),
                          }}
                        />
                        <p className="text-xs text-gray-400 mt-2">
                          {answer.date}
                        </p>
                      </div>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              ))
            ) : (
              <p className="text-center text-[var(--muted-color)]">
                No FAQs match your search query.
              </p>
            )}
          </Accordion>
        </div>
      </div>
    </>
  );
};

export default Faq;
