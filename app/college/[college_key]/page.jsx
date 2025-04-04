import CollegeDetailsNews from "@/components/CollegeDetailsNews";

import SmButton from "@/components/SmButton";
import { BsPinFill } from "react-icons/bs";
import { FaBookmark, FaRegStar } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";

import DetailsTabs from "@/components/MajorComponents/DetailsTabs";
import { PiRankingLight } from "react-icons/pi";
import CollegeDetailsBannerStar from "../CollegeDetailsBannerStar";
import CollegeDetailsTabContent from "../CollegeDetailsTabContent";

import DetailsHeroSectionImageCollage from "@/components/MajorComponents/DetailsHeroSectionImageCollage";
import SocialShare from "@/components/MajorComponents/SocialShare";
import { notFound } from "next/navigation";
import { Download, ExternalLink } from "lucide-react";
import { parseStringIntoArray, removeDoubleQuotes } from "@/app/helperFuncions";
import CollegeSEO from "@/components/seo/CollegeSEO";

const CollegeDetails = async ({ params, searchParams }) => {
  const frontend_url = process.env.NEXT_PUBLIC_FRONTEND_URL;
  const server_url = process.env.NEXT_PUBLIC_SERVER_URL;
  const image_url = process.env.NEXT_PUBLIC_IMAGE_URL;

  function addSpacesBetweenWords(text) {
    if (!text) return "";
    if (text === "CourseFee" || text === "HostelCampus")
      return text.replace(/([a-z])([A-Z])/g, "$1 & $2");

    return text.replace(/([a-z])([A-Z])/g, "$1 $2");
  }

  const college_id = parseInt(params.college_key.split("-")[0]); // Extract the dynamic route parameter
  const active = addSpacesBetweenWords(searchParams.active);
  if (!college_id) notFound();
  async function fetchCollegeData(key) {
    try {
      const full_url = `${frontend_url}/api/colleges/single_college?id=${key}`;

      const response = await fetch(full_url, { method: "GET" });

      if (!response.ok) {
        console.error(
          `Failed to fetch college data. Status: ${response.status}`
        );
        throw new Error("Failed to fetch college data");
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching data:", error.message);
      return null;
    }
  }

  async function fetchNewsData(key) {
    try {
      const full_url = `https://admissioninnepal.in/api/college-course-exam-category-news?college_id=${key}`;

      const response = await fetch(full_url, { method: "GET" });

      if (!response.ok) {
        console.error(
          `Failed to fetch college news. Status: ${response.status}`
        );
        throw new Error("Failed to fetch college data");
      }

      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error("Error fetching data:", error.message);
      return null;
    }
  }

  const collegeData = await fetchCollegeData(college_id);
  const newsData = await fetchNewsData(college_id);

  console.log("newsData", newsData);
  // if (!collegeData.collegeCourseDetails.length) notFound();

  const trendingNews = [
    {
      id: 1,
      img: "https://example.com/trending1.jpg",
      title: "NIT Patna Achieves Record Placements in 2025",
      date: "06 January 2025",
      time: "11:00 AM",
    },
    {
      id: 2,
      img: "https://example.com/trending2.jpg",
      title: "Research Paper by NIT Patna Faculty Published in Top Journal",
      date: "04 January 2025",
      time: "3:30 PM",
    },
    {
      id: 3,
      img: "https://example.com/trending3.jpg",
      title: "Tech Fest 2025 at NIT Patna Witnesses Massive Participation",
      date: "02 January 2025",
      time: "5:00 PM",
    },
    {
      id: 4,
      img: "https://example.com/trending4.jpg",
      title: "NIT Patna Collaborates with IITs for Joint Research Projects",
      date: "30 December 2024",
      time: "2:15 PM",
    },
    {
      id: 5,
      img: "https://example.com/trending5.jpg",
      title: "NIT Patna Students Bag Top Prizes at National Hackathon",
      date: "27 December 2024",
      time: "12:00 PM",
    },
  ];

  const popularNews = [
    {
      id: 1,
      img: "https://example.com/popular1.jpg",
      title: "NIT Patna Launches New Innovation Hub for Startups",
      date: "06 January 2025",
      time: "10:00 AM",
    },
    {
      id: 2,
      img: "https://example.com/popular2.jpg",
      title: "Students of NIT Patna Develop Sustainable Energy Solutions",
      date: "04 January 2025",
      time: "2:45 PM",
    },
    {
      id: 3,
      img: "https://example.com/popular3.jpg",
      title: "NIT Patna Secures Top Spot in National Research Rankings",
      date: "02 January 2025",
      time: "1:30 PM",
    },
    {
      id: 4,
      img: "https://example.com/popular4.jpg",
      title: "Faculty at NIT Patna Receive Prestigious Research Grants",
      date: "30 December 2024",
      time: "4:00 PM",
    },
    {
      id: 5,
      img: "https://example.com/popular5.jpg",
      title: "NIT Patna Alumni Start New Scholarship Program for Students",
      date: "28 December 2024",
      time: "11:15 AM",
    },
  ];

  const categories = [
    "Admissions",
    "Placements",
    "Academics",
    "Research",
    "Events",
    "Infrastructure",
    "Hostel Life",
    "Scholarships",
    "Alumni",
    "Collaborations",
    "Extracurricular Activities",
    "Workshops",
    "Rankings",
    "Achievements",
    "Innovations",
  ];
  const collegeDetailsTabs = [
    "Info",
    "Course & Fee",
    "Review",
    "Admissions",
    "Placement",
    // "Cutoff",
    "Faculty",
    "Hostel & Campus",
    "Scholarship",
  ];
  const id = "collegeDisplayPage";

  const bannerImg = removeDoubleQuotes(collegeData?.collegeDetails?.banner);
  const galleryImgs = parseStringIntoArray(
    collegeData?.collegeDetails?.gallery
  );

  const heroSectionImages = [
    ...(bannerImg ? [bannerImg] : []),
    ...galleryImgs,
  ].filter((img) => img !== null && img !== undefined);

  return (
    <>
      {/* <CollegeSEO/> */}
      <div className="h-[250px] md:h-[351px]  flex items-center md:flex-none md:items-start  relative">
        <img
          src={
            // image_url + bannerImg
            bannerImg
          }
          alt="banner"
          className=" absolute top-0 left-0 size-full object-cover"
          loading="lazy"
        />
        <div className=" bg-[#190e58ab] absolute top-0 left-0 size-full object-cover">
          <div className=" both-side-padding !container mx-auto flex h-full justify-between text-white items-center">
            <div className=" ">
              <h1 className="md:text-5xl text-2xl  font-bold ">
                {removeDoubleQuotes(
                  collegeData.collegeDetails.college_name || "coming soon"
                )}
              </h1>
              <p className="flex flex-wrap mt-2 -mb-3 md:mb-0 md:flex-nowrap gap-1 text-xs md:gap-3  text-white md:mt-3">
                <span className="flex gap-1 items-center">
                  <FaLocationDot />{" "}
                  {removeDoubleQuotes(
                    collegeData.collegeDetails.city_name || "coming soon"
                  )}
                </span>
                <span className="flex gap-1 items-center">
                  <FaBookmark />{" "}
                  {removeDoubleQuotes(
                    collegeData.collegeDetails.approved_by || "coming soon"
                  )}
                </span>
                <span className="flex gap-1 items-center">
                  <BsPinFill /> Estd.{" "}
                  {removeDoubleQuotes(
                    collegeData.collegeDetails.established_year || "coming soon"
                  )}
                </span>
                <span className="flex gap-1 items-center">
                  <FaRegStar />{" "}
                  {removeDoubleQuotes(
                    collegeData.collegeDetails.type_of_institute ||
                      "coming soon"
                  )}
                </span>
                <span className="flex gap-1 items-center">
                  <PiRankingLight /> Ranked{" "}
                  {removeDoubleQuotes(collegeData.collegeDetails.display_rank)}{" "}
                  B. Tech by The Teek 2025
                </span>
              </p>

              {removeDoubleQuotes(collegeData.collegeDetails.rating) && (
                <CollegeDetailsBannerStar
                  object={parseInt(collegeData.collegeDetails.rating)}
                />
              )}

              {removeDoubleQuotes(
                collegeData.collegeDetails.reviews?.length > 0
              ) && (
                <p className=" capitalize font-semibold text-md mt-1">
                  {removeDoubleQuotes(
                    collegeData.collegeDetails.reviews?.length
                  )}{" "}
                  reviews
                </p>
              )}
            </div>
            <DetailsHeroSectionImageCollage
              data={heroSectionImages}
              className={"hidden md:block"}
            />
          </div>
        </div>
      </div>
      <div id={id}></div>
      <DetailsTabs object={collegeDetailsTabs} active={active} id={id} />

      <div className=" both-side-padding overflow-visible !container mx-auto gap-5 flex flex-col md:flex-row mt-3 ">
        <div className="flex-1 md:max-w-[65%] lg:max-w-[72%] pb-6  rounded-lg">
          <CollegeDetailsTabContent collegeData={collegeData} />
        </div>
        <div className=" md:w-[35%] lg:w-[28%] no-print">
          <div className="bg-white  p-2 pb-3 rounded-md mb-5">
            <h3 className="text-lg font-semibold pb-3">
              Is this college the right fit for you?
            </h3>
            <div className="flex gap-2 justify-between">
              <button className="flex gap-2 py-2 px-4 bg-[var(--dark-green-color)] hover:ring-2 ring-[var(--dark-green-color)] border border-white text-white rounded-full transition-all duration-200 ease-in-out">
                Apply Now <ExternalLink className="size-5" />
              </button>
              <button className="flex  gap-2 py-2 px-4 bg-[var(--active-color)] hover:ring-2 ring-[var(--active-color)] border border-white text-white rounded-full transition-all duration-200 ease-in-out">
                <Download className="size-5" /> Get Brochure
              </button>
            </div>
          </div>
          <div className="bg-white py-3 px-2 rounded-md mb-5">
            <h3 className="text-lg font-semibold pb-3">
              Share on Social Media
            </h3>
            <SocialShare text="Here is the college to see you" />
          </div>
          <div className=" md:h-full space-y-5 md:max-h-[calc(100vh-125px)] md:overflow-hidden md:overflow-y-auto md:sticky md:top-[125px] md:z-10">
            {newsData?.latest.length > 0 && (
              <div className=" py-3 rounded-lg bg-[var(--college-card-bg-color)]">
                <h3 className="text-lg  font-bold px-2">Latest News</h3>
                <CollegeDetailsNews object={newsData.latest} />
              </div>
            )}
            {newsData?.trending.length > 0 && (
              <div className=" py-3 rounded-lg bg-[var(--college-card-bg-color)]">
                <h3 className="text-lg  font-bold px-2">Trending News</h3>
                <CollegeDetailsNews object={newsData.trending} />
              </div>
            )}
            {newsData?.popular.length > 0 && (
              <div className=" py-3 rounded-lg bg-[var(--college-card-bg-color)]">
                <h3 className="text-lg  font-bold px-2">Popular News</h3>
                <CollegeDetailsNews object={newsData.popular} />
              </div>
            )}

            <div className=" py-3 rounded-lg bg-[var(--college-card-bg-color)]">
              <h3 className="text-lg  font-bold px-2">Categories</h3>
              <div
                data-aos="fade-up"
                className="flex  gap-2 px-2 flex-wrap mt-2"
              >
                {categories.map((category, index) => (
                  <SmButton key={index} object={category} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CollegeDetails;
