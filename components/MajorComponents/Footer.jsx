import React from "react";
import {
  FaApple,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import { GrAndroid } from "react-icons/gr";

import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  const sections = [
    {
      title: "Top Colleges",
      items: [
        "MBA",
        "B. Tech/BE",
        "BCA",
        "MCA",
        "M. Tech",
        "MA",
        "BA",
        "Medical",
      ],
    },
    {
      title: "Top Exams",
      items: ["CAT", "GATE", "Jee-Main", "NEET", "XAT", "CLAT", "MAT"],
    },
    {
      title: "Study Abroad",
      items: [
        "Canada",
        "USA",
        "UK",
        "Ukraine",
        "Germany",
        "Australia",
        "Italy",
        "Ireland",
      ],
    },
    {
      title: "Quick Access",
      items: [
        "About Us",
        "Contact Us",
        "Join Us",
        "Advertising",
        "Visual Stories",
      ],
    },
    {
      title: "Top Universities",
      items: [
        "CUSAT",
        "MNIT Jaipur",
        "NIT Trichy",
        "TEZPUR University",
        "ANNA University",
        "DTU",
        "NIT Jalandhar",
        "PUCHD",
      ],
    },
    {
      title: "Top Courses",
      items: [
        "Data Science",
        "Artificial Intelligence",
        "Cyber Security",
        "Blockchain",
        "Digital Marketing",
        "Finance",
        "Graphic Design",
        "Web Development",
      ],
    },
  ];
  
  return (
    <div className="bg-[var(--footer-bg-color)] ">
      <div className=" !container both-side-padding mx-auto grid grid-cols-2 pt-4 pb-4 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {sections.map((section, index) => (
          <div key={index}>
            <h2 className="text-lg font-semibold text-white">
              {section.title}
            </h2>
            <ul className="mt-2">
              {section.items.map((item, index) => (
                <li
                  key={index}
                  className="text-[var(--muted-color)] mt-1 hover:text-white hover:underline cursor-pointer transition-all duration-200 ease-in-out font-semibold font-raleway text-xs"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="bg-[var(--muted-color)]  h-[1px]"></div>
      <div className=" !container both-side-padding mx-auto grid grid-cols-2 pt-4 pb-4 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {sections.map((section, index) => (
          <div key={index}>
            <h2 className="text-lg font-semibold text-white">
              {section.title}
            </h2>
            <ul className="mt-2">
              {section.items.map((item, index) => (
                <li
                  key={index}
                  className="text-[var(--muted-color)] mt-1 hover:text-white cursor-pointer transition-all duration-200 ease-in-out font-semibold text-xs font-raleway"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="bg-[var(--muted-color)] h-[1px]"></div>

      <div className=" !container  both-side-padding mx-auto flex flex-col gap-5 md:flex-row my-3 justify-between items-center py-4 md:py-2">
        <div className="flex items-center gap-2">
          <div className="text-[var(--muted-color)] border-[var(--muted-color)] hover:border-white hover:text-white rounded-lg w-fit font-semibold py-2 px-3 border flex items-center gap-2 cursor-pointer transition-all duration-200 ease-in-out">
            <GrAndroid className="text-2xl" />{" "}
            <p className="text-xs font-raleway">
              Download on the
              <br />
              <span>Play Store</span>
            </p>
          </div>
          <div className="text-[var(--muted-color)] border-[var(--muted-color)] hover:border-white hover:text-white rounded-lg w-fit font-semibold py-2 px-3 border flex items-center gap-2 cursor-pointer transition-all duration-200 ease-in-out">
            <FaApple className="text-2xl" />{" "}
            <p className="text-xs font-raleway">
              Download on the
              <br />
              <span>Play Store</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="h-10 w-10 social-icon before:bg-[#ff0033] border-[#ff0033] text-[#ff0033] hover:text-white hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center text-2xl border font-semibold">
            <FaYoutube />
          </span>
          <span className="h-10 w-10 social-icon before:bg-[white] border-[white] text-[white] hover:text-black hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center text-2xl border font-semibold">
            <FaXTwitter />
          </span>
          <span className="h-10 w-10 social-icon before:bg-[#0866ff] border-[#0866ff] text-[#0866ff] hover:text-white hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center text-2xl border font-semibold">
            <FaLinkedinIn />
          </span>
          <span className="h-10 w-10 social-icon before:bg-[#fc2448] border-[#fc2448] text-[#fc2448] hover:text-white hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center text-2xl border font-semibold">
            <FaInstagram />
          </span>
          <span className="h-10 w-10 social-icon before:bg-[#0866ff] border-[#0866ff] text-[#0866ff] hover:text-white hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center text-2xl border font-semibold">
            <FaFacebookF />
          </span>
        </div>
      </div>
        <div className="bg-[var(--muted-color)] h-[1px]"></div>
        <div className=" !container both-side-padding mx-auto flex justify-between items-center py-1">
            <p className="text-center text-[var(--muted-color)] text-sm py-2">
                <span className="hover:text-white transition-all duration-200 ease-in cursor-pointer">Terms & Conditions</span> | <span className="hover:text-white transition-all duration-200 ease-in cursor-pointer">Privacy Policy</span> | <span className="hover:text-white transition-all duration-200 ease-in cursor-pointer">Disclaimer</span>
            </p>
            <p className="text-center text-[var(--muted-color)] text-sm py-2">© {new Date().getFullYear()} College Directory. All Rights Reserved.</p>
        </div>
    </div>
  );
};

export default Footer;
