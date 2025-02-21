"use client";
import React from "react";
import {
  FaApple,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPinterest,
  FaYoutube,
} from "react-icons/fa";
import { GrAndroid } from "react-icons/gr";

import { FaXTwitter } from "react-icons/fa6";
import useAppStore from "@/Store/useAppStore";
import Link from "next/link";

const Footer = () => {
  const { topColleges, topCourses, topExams, topCountries } = useAppStore();

  function removeDoubleQuotes(input) {
    if (!input) return "";
    const strInput = String(input);
    if (strInput.includes('"')) return strInput.replace(/"/g, "");
    return strInput;
  }
  function topUrl(input, quoteType = '"') {
    if (input === null || input === undefined) return "";
    const strInput = String(input);
    const quoteRegex = new RegExp(quoteType, "g");
    const noQuotes = strInput.replace(quoteRegex, "");
    const withHyphens = noQuotes.replace(/\s+/g, "-");
    return withHyphens;
  }

  const topUniversities = [
    { id: 1, name: "IIT Bombay" },
    { id: 2, name: "IIT Delhi" },
    { id: 3, name: "IIT Madras" },
    { id: 4, name: "IIM Ahmedabad" },
    { id: 5, name: "IIM Bangalore" },
    { id: 6, name: "IIT Kanpur" },
    { id: 7, name: "IIT Kharagpur" },
    { id: 8, name: "IIM Calcutta" },
    { id: 9, name: "JNU" },
    { id: 10, name: "BITS Pilani" },
  ];

  const trendingLinks = [
    { id: 1, name: "Top engineering college in India" },
    { id: 2, name: "Top medical college in India" },
    { id: 3, name: "Top MBA college in India" },
    { id: 4, name: "Top arts college in India" },
    { id: 5, name: "Top science college in India" },
    { id: 6, name: "Top law college in India" },
    { id: 7, name: "Top design college in India" },
    { id: 8, name: "Top polytechnic college in India" },
    { id: 9, name: "Top business school in India" },
    { id: 10, name: "Top research institution in India" },
  ];
  const trendingEducationNews = [
    { id: 1, name: "AI & Education Day" },
    { id: 2, name: "Karnataka Conclave" },
    { id: 3, name: "UPSC Civil Services" },
    { id: 4, name: "Pearl Academy Meta" },
    { id: 5, name: "Schools Reopen Patna" },
    { id: 6, name: "IGNOU MBA Odia" },
    { id: 7, name: "JEE Main 2025" },
    { id: 8, name: "WBJEE Registration" },
    { id: 9, name: "NEET PG Round 3" },
    { id: 10, name: "SSC MTS Results" },
  ];

  const cutoffPredictors = [
    { id: 1, name: "JEE Cutoff Predictor" },
    { id: 2, name: "NEET Cutoff Predictor" },
    { id: 3, name: "CAT Cutoff Predictor" },
    { id: 4, name: "GATE Cutoff Predictor" },
    { id: 5, name: "UPSC Cutoff Predictor" },
    { id: 6, name: "XAT Cutoff Predictor" },
    { id: 7, name: "MAT Cutoff Predictor" },
    { id: 8, name: "CLAT Cutoff Predictor" },
    { id: 9, name: "SNAP Cutoff Predictor" },
    { id: 10, name: "IIFT Cutoff Predictor" },
  ];
  const maxPlacementsByCollege = [
    { id: 1, name: "IIT Bombay - INR 1.46 CPA" },
    { id: 2, name: "IIM Ahmedabad - INR 70 LPA" },
    { id: 3, name: "IIT Delhi - INR 1.2 CPA" },
    { id: 4, name: "IIM Bangalore - INR 60 LPA" },
    { id: 5, name: "BITS Pilani - INR 52 LPA" },
    { id: 6, name: "IIT Madras - INR 1.1 CPA" },
    { id: 7, name: "IIM Calcutta - INR 60 LPA" },
    { id: 8, name: "IIT Kharagpur - INR 1 CPA" },
    { id: 9, name: "IIM Lucknow - INR 50 LPA" },
    { id: 10, name: "IIT Roorkee - INR 1 CPA" },
  ];

  const quickAccessLinks = [
    { name: "Home", link: "/" },
    { name: "Colleges List", link: "/colleges" },
    { name: "Courses List", link: "/courses" },
    { name: "Exams List", link: "/exams" },
    { name: "Countries List", link: "/countries" },
    { name: "Universities List", link: "/universities" },
    { name: "Predictors List", link: "/predictors" },
    { name: "Blogs", link: "/blogs" },
    { name: "News List", link: "/news" },
  ];

  return (
    <div className="bg-[var(--footer-bg-color)] mb-[53px] md:mb-0 ">
      <div className=" !container both-side-padding mx-auto grid grid-cols-2 pt-4 pb-4 md:grid-cols-4 lg:grid-cols-5 gap-4">
        <div>
          <h2 className="text-lg font-semibold text-white">Trending Links</h2>
          <div className="mt-2">
            {trendingLinks.slice(0, 10).map((item, index) => (
              <Link
                href={`/colleges/${item.id + "-" + topUrl(item.name)}?top=true`}
                key={index}
                className="text-[var(--muted-color)] mb-3 hover:text-white hover:underline cursor-pointer transition-all duration-200 ease-in-out  text-sm"
              >
                <p>{removeDoubleQuotes(item.name)}</p>
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">Top Courses</h2>
          <div className="mt-2">
            {topCourses.slice(0, 10).map((item, index) => (
              <Link
                href={`/course_details/${
                  item.id + "-" + topUrl(item.course_short_name)
                }`}
                key={index}
                className="text-[var(--muted-color)] mb-3 hover:text-white hover:underline cursor-pointer transition-all duration-200 ease-in-out  text-sm"
              >
                <p>{removeDoubleQuotes(item.course_short_name)}</p>
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">Top Exams</h2>
          <div className="mt-2">
            {topExams.slice(0, 10).map((item, index) => (
              <Link
                href={`/exam_details/${item.id + "-" + topUrl(item.exam_name)}`}
                key={index}
                className="text-[var(--muted-color)] mt-1 hover:text-white hover:underline cursor-pointer transition-all duration-200 ease-in-out font-semibold  text-xs"
              >
                <p>{removeDoubleQuotes(item.exam_name)}</p>
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">Cutoff Predictors</h2>
          <div className="mt-2">
            {cutoffPredictors.slice(0, 10).map((item, index) => (
              <Link
                href={`/predictors/${
                  item.id + "-" + topUrl(item.name)
                }`}
                key={index}
                className="text-[var(--muted-color)] mb-3 hover:text-white hover:underline cursor-pointer transition-all duration-200 ease-in-out text-sm"
              >
                <p>{removeDoubleQuotes(item.name)}</p>
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">Study Abroad!</h2>
          <div className="mt-2">
            {topCountries.slice(0, 10).map((item, index) => (
              <Link
                href={`/country_details/${item.id + "-" + topUrl(item.name)}`}
                key={index}
                className="text-[var(--muted-color)] mb-3 hover:text-white hover:underline cursor-pointer transition-all duration-200 ease-in-out text-sm"
              >
                <p>{removeDoubleQuotes(item.name)}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="bg-[var(--muted-color)]  h-[1px]"></div>
      <div className=" !container both-side-padding mx-auto grid grid-cols-2 pt-4 pb-4 md:grid-cols-4 lg:grid-cols-5 gap-4">
        <div>
          <h2 className="text-lg font-semibold text-white">Trending News</h2>
          <div className="mt-2">
            {trendingEducationNews.slice(0, 10).map((item, index) => (
              <Link
                href={`/news_details/${item.id + "-" + topUrl(item.name)}`}
                key={index}
                className="text-[var(--muted-color)] mb-3 hover:text-white hover:underline cursor-pointer transition-all duration-200 ease-in-out  text-sm"
              >
                <p>{removeDoubleQuotes(item.name)}</p>
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">Top Colleges</h2>
          <div className="mt-2">
            {topColleges.map((item, index) => (
              <Link
                href={`/college_details/${
                  item.id + "-" + topUrl(item.popular_name)
                }`}
                key={index}
                className="text-[var(--muted-color)] mb-3 hover:text-white hover:underline cursor-pointer transition-all duration-200 ease-in-out text-sm"
              >
                <p>{removeDoubleQuotes(item.popular_name)}</p>
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">Top Universities</h2>
          <div className="mt-2">
            {topUniversities.slice(0, 10).map((item, index) => (
              <Link
                href={`/university_details/${
                  item.id + "-" + topUrl(item.name)
                }`}
                key={index}
                className="text-[var(--muted-color)] mb-3 hover:text-white hover:underline cursor-pointer transition-all duration-200 ease-in-out text-sm"
              >
                <p>{removeDoubleQuotes(item.name)}</p>
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">
            Top College Placements
          </h2>
          <div className="mt-2">
            {maxPlacementsByCollege.slice(0, 10).map((item, index) => (
              <Link
                href={`/college_details/${item.id + "-" + topUrl(item.name)}`}
                key={index}
                className="text-[var(--muted-color)] mb-3 hover:text-white hover:underline cursor-pointer transition-all duration-200 ease-in-out text-sm"
              >
                <p>{removeDoubleQuotes(item.name)}</p>
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white">
            Quick Access Links
          </h2>
          <div className="mt-2">
            {quickAccessLinks.slice(0, 10).map((item, index) => (
              <Link
                href={item.link}
                key={index}
                className="text-[var(--muted-color)] mb-3 hover:text-white hover:underline cursor-pointer transition-all duration-200 ease-in-out text-sm"
              >
                <p>{removeDoubleQuotes(item.name)}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="bg-[var(--muted-color)] h-[1px]"></div>

      <div className=" !container  both-side-padding mx-auto flex flex-col gap-5 md:flex-row my-3 justify-between items-center py-4 md:py-2">
        <div className="flex items-center gap-2">
          <div className="text-[var(--muted-color)] border-[var(--muted-color)] hover:border-white hover:text-white rounded-lg w-fit font-semibold py-2 px-3 border flex items-center gap-2 cursor-pointer transition-all duration-200 ease-in-out">
            <GrAndroid className="text-2xl" />{" "}
            <p className="text-xs ">
              Download on the
              <br />
              <span>Play Store</span>
            </p>
          </div>
          <div className="text-[var(--muted-color)] border-[var(--muted-color)] hover:border-white hover:text-white rounded-lg w-fit font-semibold py-2 px-3 border flex items-center gap-2 cursor-pointer transition-all duration-200 ease-in-out">
            <FaApple className="text-2xl" />{" "}
            <p className="text-xs ">
              Download on the
              <br />
              <span>Play Store</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link href={'https://in.pinterest.com/admission_wala/'} target="_blank" className="h-10 w-10 social-icon before:bg-[#ff0033] border-[#ff0033] text-[#ff0033] hover:text-white hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center text-2xl border font-semibold">
            <FaYoutube />
          </Link>
          <Link href={'https://in.pinterest.com/admission_wala/'} target="_blank" className="h-10 w-10 social-icon before:bg-[#ff0033] border-[#ff0033] text-[#ff0033] hover:text-white hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center text-2xl border font-semibold">
            <FaPinterest />
          </Link>
          <Link href={'https://x.com/admission53275'} target="_blank" className="h-10 w-10 social-icon before:bg-[white] border-[white] text-[white] hover:text-black hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center text-2xl border font-semibold">
            <FaXTwitter />
          </Link>
          <Link href={'https://www.linkedin.com/in/admission-wala-069b95344/'} target="_blank" className="h-10 w-10 social-icon before:bg-[#0866ff] border-[#0866ff] text-[#0866ff] hover:text-white hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center text-2xl border font-semibold">
            <FaLinkedinIn />
          </Link>
          <Link href={'https://www.instagram.com/admission_wala_/'} target="_blank" className="h-10 w-10 social-icon before:bg-[#fc2448] border-[#fc2448] text-[#fc2448] hover:text-white hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center text-2xl border font-semibold">
            <FaInstagram />
          </Link>
          <Link href={'https://www.facebook.com/admissionwalaIndia/'} target="_blank" className="h-10 w-10 social-icon before:bg-[#0866ff] border-[#0866ff] text-[#0866ff] hover:text-white hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center text-2xl border font-semibold">
            <FaFacebookF />
          </Link>
        </div>
      </div>
      <div className="bg-[var(--muted-color)] h-[1px]"></div>
      <div className=" !container both-side-padding mx-auto flex justify-between items-center py-1">
        <p className="text-center text-[var(--muted-color)] text-sm py-2">
          <Link href={'/policies/terms-condition'} className="hover:text-white transition-all duration-200 ease-in cursor-pointer">
            Terms & Conditions
          </Link>{" "}
          |{" "}
          <Link href={'/policies/privacy'} className="hover:text-white transition-all duration-200 ease-in cursor-pointer">
            Privacy Policy
          </Link>{" "}
          |{" "}
          <Link href={'/policies/disclaimer'} className="hover:text-white transition-all duration-200 ease-in cursor-pointer">
            Disclaimer
          </Link>
        </p>
        <p className="text-center text-[var(--muted-color)] text-sm py-2">
          © {new Date().getFullYear()} . All Rights Reserved. @ Developed by <Link className=" underline hover:text-white" target="_blank" href={'https://www.shishtechnology.com/'}>Shish Technology</Link>
        </p>
      </div>
    </div>
  );
};

export default Footer;
