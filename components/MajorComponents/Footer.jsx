"use client";
import React, { useEffect, useState } from "react";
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
import { formatString, removeDoubleQuotes } from "@/app/helperFuncions";

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

const Footer = () => {
  const { topColleges, topCourses, topExams, topCountries } = useAppStore();
  const [course, setCourse] = useState([]);
  const [colleges, setColleges] = useState([]);
  const [exams, setExams] = useState([]);
  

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

  /**
   * Transform API data to footer format with slug support
   * Handles both old and new API structures
   */
  const transformObjects = (data, keyToTransform, slugKey = 'slug') => {
    if (!Array.isArray(data) || data.length === 0) return [];
    
    return data.map((item) => ({
      id: item.id || null,
      name: removeDoubleQuotes(item[keyToTransform] || item.name || ""),
      slug: item[slugKey] || item.slug || null,
    })).filter(item => item.name); // Filter out items with no name
  };

  useEffect(() => {
    // Only update if store data exists and local state is empty
    if (topCourses?.length > 0 && course.length === 0) {
      setCourse(transformObjects(topCourses, "course_short_name", "slug"));
    }
    if (topColleges?.length > 0 && colleges.length === 0) {
      setColleges(transformObjects(topColleges, "college_name", "slug"));
    }
    if (topExams?.length > 0 && exams.length === 0) {
      setExams(transformObjects(topExams, "short_name", "slug"));
    }
  }, [topCourses, topColleges, topExams, course.length, colleges.length, exams.length]);

  const footerItems = [
    { title: "Trending Links", items: trendingLinks, path: "colleges", useStaticPath: true },
    { title: "Top Courses", items: course, path: "courses", useSlug: true },
    { title: "Top Exams", items: exams, path: "exams", useSlug: true },
    {
      title: "Cutoff Predictors",
      items: cutoffPredictors,
      path: "predictors",
      useStaticPath: true,
    },
    {
      title: "Study Abroad!",
      items: topCountries || [],
      path: "countries",
      useSlug: true,
    },
    {
      title: "Trending News",
      items: trendingEducationNews,
      path: "news",
      useStaticPath: true,
    },
    { title: "Top Colleges", items: colleges, path: "colleges", useSlug: true },
    {
      title: "Top Universities",
      items: topUniversities,
      path: "universities",
      useStaticPath: true,
    },
    {
      title: "Top College Placements",
      items: maxPlacementsByCollege,
      path: "colleges",
      useStaticPath: true,
    },
    { title: "Quick Access Links", items: quickAccessLinks, path: "", useDirectLink: true },
  ];

  return (
    <div className="bg-[var(--footer-bg-color)] pb-14 md:pb-0">
      {/* Mobile View: Accordion */}
      <div className="md:hidden container both-side-padding mx-auto pt-4 pb-4">
        <Accordion type="single" collapsible>
          {footerItems.map((section, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-white">
                {section.title}
              </AccordionTrigger>
              <AccordionContent>
                <div className="flex flex-col gap-2">
                  {section.items?.slice(0, 10).map((item, i) => {
                    // Generate proper link based on section configuration
                    let href = "/";
                    
                    if (section.useDirectLink && item.link) {
                      href = item.link;
                    } else if (section.useSlug && item.slug) {
                      href = `/${section.path}/${item.slug}`;
                    } else if (section.path) {
                      href = `/${section.path}/${item.id ? item.id + "-" : ""}${formatString(item.name)}`;
                    }
                    
                    return (
                      <Link
                        key={i}
                        href={href}
                        className="text-[var(--muted-color)] hover:text-white hover:underline text-sm transition-all duration-200 ease-in-out"
                      >
                        {removeDoubleQuotes(item.name)}
                      </Link>
                    );
                  })}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      {/* Desktop View: Grid */}
      <div className="hidden md:grid container both-side-padding mx-auto  grid-cols-2 pt-4 pb-4 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {footerItems.map((section, index) => (
          <div key={index} value={`item-${index}`}>
            <h2 className="text-white">{section.title}</h2>
            <ul className="mt-1">
              <li className="flex flex-col gap-[2px]">
                {section.items?.slice(0, 8).map((item, i) => {
                  // Generate proper link based on section configuration
                  let href = "/";
                  
                  if (section.useDirectLink && item.link) {
                    href = item.link;
                  } else if (section.useSlug && item.slug) {
                    href = `/${section.path}/${item.slug}`;
                  } else if (section.path) {
                    href = `/${section.path}/${item.id ? item.id + "-" : ""}${formatString(item.name)}`;
                  }
                  
                  return (
                    <Link
                      key={i}
                      href={href}
                      className="text-[var(--muted-color)] hover:text-white hover:underline text-xs transition-all duration-200 ease-in-out"
                    >
                      {removeDoubleQuotes(item.name)}
                    </Link>
                  );
                })}
              </li>
            </ul>
          </div>
        ))}
      </div>

      <div className="bg-[var(--muted-color)] h-[1px]"></div>

      {/* Social Media & Store Links */}
      <div className="container both-side-padding mx-auto flex flex-col gap-3 md:gap-5 md:flex-row justify-between items-center py-4 md:py-2">
        <div className="flex order-2 md:order-none items-center gap-2">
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
        <div className="flex w-full md:w-fit justify-between md:justify-normal items-center gap-2">
          <Link
          target="_blank"
            href="https://www.youtube.com/"
            className="social-icon size-10  bg-[#ff0033] text-white  social-icon md:bg-transparent md:before:bg-[#ff0033] border-[#ff0033] md:text-[#ff0033] hover:text-white hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center  text-xl border font-semibold"
          >
            <FaYoutube />
          </Link>
          <Link
          target="_blank"
            href="https://www.instagram.com/admission_wala_/"
            className="social-icon size-10  bg-[#fb2c79] text-white  social-icon md:bg-transparent md:before:bg-[#fb2c79] border-[#fb2c79] md:text-[#fb2c79] hover:text-white hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center  text-xl border font-semibold"
          >
            <FaInstagram />
          </Link>
          <Link
          target="_blank"
            href="https://x.com/admission53275"
            className="social-icon size-10  bg-[#fff] text-black  social-icon md:bg-transparent md:before:bg-[#fff] border-[#fff] md:text-[#fff] hover:text-black hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center  text-xl border font-semibold"
          >
            <FaXTwitter />
          </Link>
          <Link
          target="_blank"
            href="https://www.linkedin.com/in/admission-wala-069b95344/"
            className="social-icon size-10  bg-[#0a66c2] text-white  social-icon md:bg-transparent md:before:bg-[#0a66c2] border-[#0a66c2] md:text-[#0a66c2] hover:text-white hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center  text-xl border font-semibold"
          >
            <FaLinkedinIn />
          </Link>

          <Link
          target="_blank"
            href="https://in.pinterest.com/admission_wala/"
            className="social-icon size-10  bg-[#e60023] text-white  social-icon md:bg-transparent md:before:bg-[#e60023] border-[#e60023] md:text-[#e60023] hover:text-white hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center  text-xl border font-semibold"
          >
            <FaPinterest />
          </Link>
          <Link
          target="_blank"
            href="https://www.facebook.com/admissionwalaIndia/"
            className="social-icon size-10  bg-[#0866ff] text-white  social-icon md:bg-transparent md:before:bg-[#0866ff] border-[#0866ff] md:text-[#0866ff] hover:text-white hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center  text-xl border font-semibold"
          >
            <FaFacebookF />
          </Link>
        </div>
      </div>

      <div className="bg-[var(--muted-color)] h-[1px]"></div>

      {/* Footer Text */}
      <div className="container both-side-padding mx-auto flex flex-col md:flex-row md:justify-between items-center py-2">
        <p className="text-[var(--muted-color)] flex flex-wrap justify-center md:justify-start gap-2  text-sm">
          <Link href="/policies/terms-condition" className="hover:text-white">
            Terms & Conditions
          </Link>{'  '}
          |
          <Link href="/policies/privacy" className="hover:text-white">
            Privacy Policy
          </Link>{' '}
         |
          <Link href="/policies/disclaimer" className="hover:text-white">
            Disclaimer
          </Link>
          |
          <Link href="/policies/refund" className="hover:text-white">
            Refund Policy
          </Link>
          |
          <Link href="/sitemap.xml" className="hover:text-white">
            XML Sitemap
          </Link>
          |
          <Link href="/sitemap" className="hover:text-white">
            HTML Sitemap
          </Link>
        </p>
        <p className="text-[var(--muted-color)] text-xs">
          © {new Date().getFullYear()} All Rights Reserved. Developed by
          <Link
            href="https://www.shishtechnology.com/"
            className="underline whitespace-nowrap pl-1 text-sm text-white md:text-[var(--muted-color)] md:hover:text-white"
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
