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
import { removeDoubleQuotes } from "@/app/helperFuncions";

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";


const Footer = () => {
  const { topColleges, topCourses, topExams, topCountries } = useAppStore();

  function topUrl(input, quoteType = '"') {
    if (input === null || input === undefined) return "";
    const strInput = String(input).toLocaleLowerCase();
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
    <div className="bg-[var(--footer-bg-color)] pb-14 md:pb-0">
      {/* Mobile View: Accordion */}
      <div className="md:hidden container both-side-padding mx-auto pt-4 pb-4">
        <Accordion type="single" collapsible>
          {[
            { title: "Trending Links", items: trendingLinks, path: "colleges" },
            { title: "Top Courses", items: topCourses, path: "course" },
            { title: "Top Exams", items: topExams, path: "exam" },
            {
              title: "Cutoff Predictors",
              items: cutoffPredictors,
              path: "predictors",
            },
            {
              title: "Study Abroad!",
              items: topCountries,
              path: "country_details",
            },
            {
              title: "Trending News",
              items: trendingEducationNews,
              path: "news_details",
            },
            { title: "Top Colleges", items: topColleges, path: "college" },
            {
              title: "Top Universities",
              items: topUniversities,
              path: "university",
            },
            {
              title: "Top College Placements",
              items: maxPlacementsByCollege,
              path: "college",
            },
            { title: "Quick Access Links", items: quickAccessLinks, path: "" },
          ].map((section, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className='text-white'>{section.title}</AccordionTrigger>
              <AccordionContent>
                <div className="flex flex-col gap-2">
                  {section.items.slice(0, 10).map((item, i) => (
                    <Link
                      key={i}
                      href={`/${section.path}/${
                        item.id + "-" + topUrl(item.name)
                      }`}
                      className="text-[var(--muted-color)] hover:text-white hover:underline text-sm transition-all duration-200 ease-in-out"
                    >
                      {removeDoubleQuotes(item.name)}
                    </Link>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      {/* Desktop View: Grid */}
      <div className="hidden md:grid container both-side-padding mx-auto  grid-cols-2 pt-4 pb-4 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {/* Existing Grid Sections Here */}
      </div>

      <div className="bg-[var(--muted-color)] h-[1px]"></div>

      {/* Social Media & Store Links */}
      <div className="container both-side-padding mx-auto flex flex-col gap-5 md:flex-row my-3 justify-between items-center py-4 md:py-2">
        <div className="flex items-center gap-2">
          <div className="text-[var(--muted-color)] border-[var(--muted-color)] hover:border-white hover:text-white rounded-lg w-fit font-semibold py-2 px-3 border flex items-center gap-2 cursor-pointer transition-all duration-200 ease-in-out">
            <GrAndroid className="text-2xl" />
            <p className="text-xs">
              Download on the <br />
              <span>Play Store</span>
            </p>
          </div>
          <div className="text-[var(--muted-color)] border-[var(--muted-color)] hover:border-white hover:text-white rounded-lg w-fit font-semibold py-2 px-3 border flex items-center gap-2 cursor-pointer transition-all duration-200 ease-in-out">
            <FaApple className="text-2xl" />
            <p className="text-xs">
              Download on the <br />
              <span>App Store</span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link href="https://www.youtube.com/" className="social-icon">
            <FaYoutube className="text-2xl text-red-500" />
          </Link>
          <Link href="https://www.pinterest.com/" className="social-icon">
            <FaPinterest className="text-2xl text-red-500" />
          </Link>
          <Link href="https://x.com/" className="social-icon">
            <FaXTwitter className="text-2xl text-white" />
          </Link>
          <Link href="https://www.linkedin.com/" className="social-icon">
            <FaLinkedinIn className="text-2xl text-blue-500" />
          </Link>
          <Link href="https://www.instagram.com/" className="social-icon">
            <FaInstagram className="text-2xl text-pink-500" />
          </Link>
          <Link href="https://www.facebook.com/" className="social-icon">
            <FaFacebookF className="text-2xl text-blue-500" />
          </Link>
        </div>
      </div>

      <div className="bg-[var(--muted-color)] h-[1px]"></div>

      {/* Footer Text */}
      <div className="container both-side-padding mx-auto flex justify-between items-center py-1">
        <p className="text-[var(--muted-color)] text-sm">
          <Link href="/policies/terms-condition" className="hover:text-white">
            Terms & Conditions
          </Link>{" "}
          |
          <Link href="/policies/privacy" className="hover:text-white">
            Privacy Policy
          </Link>{" "}
          |
          <Link href="/policies/disclaimer" className="hover:text-white">
            Disclaimer
          </Link>
        </p>
        <p className="text-[var(--muted-color)] text-sm">
          © {new Date().getFullYear()} All Rights Reserved. Developed by
          <Link
            href="https://www.shishtechnology.com/"
            className="underline hover:text-white"
          >
            {" "}
            Shish Technology
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Footer;
