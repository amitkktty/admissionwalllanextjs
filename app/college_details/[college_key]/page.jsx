import CollegeDetailsNews from "@/components/CollegeDetailsNews";

import SmButton from "@/components/SmButton";
import { BsPinFill } from "react-icons/bs";
import { FaBookmark, FaRegStar } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";

import DetailsTabs from "@/components/MajorComponents/DetailsTabs";
import { PiRankingLight } from "react-icons/pi";
import CollegeDetailsBannerStar from "../CollegeDetailsBannerStar";
import CollegeDetailsTabContent from "../CollegeDetailsTabContent";

import qs from "qs";

const CollegeDetails =  async({ params, searchParams }) => {
  const frontend_url = process.env.NEXT_PUBLIC_FRONTEND_URL;
  const server_url = process.env.NEXT_PUBLIC_SERVER_URL;
  const image_url = process.env.NEXT_PUBLIC_IMAGE_URL;

  function addSpacesBetweenWords(text) {
    if (!text) return "";
    if (text === "CourseFee" || text === "HostelCampus")return text.replace(/([a-z])([A-Z])/g, "$1 & $2");
    
    return text.replace(/([a-z])([A-Z])/g, "$1 $2");
  }

  function removeDoubleQuotes(input) {
    if (!input) return "";
    const strInput = String(input);
    if (strInput.includes('"')) return strInput.replace(/"/g, "");
    return strInput;
  }

  const college_id = parseInt(params.college_key.split('-')[0]); // Extract the dynamic route parameter
  const active = addSpacesBetweenWords(searchParams.active);
   
  async function fetchCollegeData(key) {
    if (!key) {
      console.error("Invalid key: key is undefined or null.");
      return null;
    }
  
    try {
      const full_url = `${frontend_url}/api/colleges/single_college?id=${key}`;
  
      const response = await fetch(full_url, { method: "GET" });
  
      if (!response.ok) {
        console.error(`Failed to fetch college data. Status: ${response.status}`);
        throw new Error("Failed to fetch college data");
      }
  
      const data = await response.json();
      return data; 
    } catch (error) {
      console.error("Error fetching data:", error.message);
      return null; 
    }
  }
  const collegeData = await fetchCollegeData(college_id);

  const trendingNews = [
    {
      img: "https://example.com/trending1.jpg",
      title: "NIT Patna Achieves Record Placements in 2025",
      date: "06 January 2025",
      time: "11:00 AM",
    },
    {
      img: "https://example.com/trending2.jpg",
      title: "Research Paper by NIT Patna Faculty Published in Top Journal",
      date: "04 January 2025",
      time: "3:30 PM",
    },
    {
      img: "https://example.com/trending3.jpg",
      title: "Tech Fest 2025 at NIT Patna Witnesses Massive Participation",
      date: "02 January 2025",
      time: "5:00 PM",
    },
    {
      img: "https://example.com/trending4.jpg",
      title: "NIT Patna Collaborates with IITs for Joint Research Projects",
      date: "30 December 2024",
      time: "2:15 PM",
    },
    {
      img: "https://example.com/trending5.jpg",
      title: "NIT Patna Students Bag Top Prizes at National Hackathon",
      date: "27 December 2024",
      time: "12:00 PM",
    },
    {
      img: "https://example.com/trending6.jpg",
      title: "New AI Lab Inaugurated at NIT Patna",
      date: "25 December 2024",
      time: "10:00 AM",
    },
    {
      img: "https://example.com/trending7.jpg",
      title: "NIT Patna Hosts International Robotics Championship",
      date: "20 December 2024",
      time: "4:00 PM",
    },
    {
      img: "https://example.com/trending8.jpg",
      title: "Campus Placement for 2025 Batch Reaches New Heights",
      date: "15 December 2024",
      time: "11:30 AM",
    },
    {
      img: "https://example.com/trending9.jpg",
      title: "NIT Patna Ranked Among Top 10 Engineering Colleges",
      date: "10 December 2024",
      time: "3:00 PM",
    },
    {
      img: "https://example.com/trending10.jpg",
      title: "Alumni Association Hosts Grand Reunion Event",
      date: "05 December 2024",
      time: "6:00 PM",
    },
  ];
  const popularNews = [
    {
      img: "https://example.com/popular1.jpg",
      title: "NIT Patna Launches New Innovation Hub for Startups",
      date: "06 January 2025",
      time: "10:00 AM",
    },
    {
      img: "https://example.com/popular2.jpg",
      title: "Students of NIT Patna Develop Sustainable Energy Solutions",
      date: "04 January 2025",
      time: "2:45 PM",
    },
    {
      img: "https://example.com/popular3.jpg",
      title: "NIT Patna Secures Top Spot in National Research Rankings",
      date: "02 January 2025",
      time: "1:30 PM",
    },
    {
      img: "https://example.com/popular4.jpg",
      title: "Faculty at NIT Patna Receive Prestigious Research Grants",
      date: "30 December 2024",
      time: "4:00 PM",
    },
    {
      img: "https://example.com/popular5.jpg",
      title: "NIT Patna Alumni Start New Scholarship Program for Students",
      date: "28 December 2024",
      time: "11:15 AM",
    },
    {
      img: "https://example.com/popular6.jpg",
      title: "National-Level Coding Competition Hosted by NIT Patna",
      date: "25 December 2024",
      time: "9:00 AM",
    },
    {
      img: "https://example.com/popular7.jpg",
      title: "NIT Patna Hosts Seminar on Emerging Trends in AI and ML",
      date: "20 December 2024",
      time: "3:30 PM",
    },
    {
      img: "https://example.com/popular8.jpg",
      title:
        "Record-Breaking Number of Internships Secured by NIT Patna Students",
      date: "18 December 2024",
      time: "12:00 PM",
    },
    {
      img: "https://example.com/popular9.jpg",
      title: "NIT Patna Expands International Collaborations in Research",
      date: "15 December 2024",
      time: "5:00 PM",
    },
    {
      img: "https://example.com/popular10.jpg",
      title: "NIT Patna Marks 100 Years with Grand Celebrations",
      date: "10 December 2024",
      time: "6:00 PM",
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
    "Cutoff",
    "Faculty",
    "Hostel & Campus",
    "Scholarship",
    "News",
  ];
  return (
    <>
      <div className="h-[250px] md:h-[351px] relative">
        <img
          src={`${image_url + collegeData.collegeDetails.banner|| 'https://via.placeholder.com/1920x1080.png'}`}
          alt="banner img"
          className="w-full h-full object-cover absolute top-0 left-0  "
        />
        <div className="absolute h-full w-full bg-[var(--banner-bg-color)] flex flex-col text-white justify-center items-center">
          <div className=" both-side-padding !container mx-auto flex md:items-start items-center flex-col  ">
            <h1 className="md:text-5xl text-2xl text-center md:text-start font-bold font-raleway">
              {removeDoubleQuotes(collegeData.collegeDetails.college_name || 'coming soon')}
            </h1>
            <p className="flex flex-wrap justify-center mt-2 -mb-3 md:mb-0 md:flex-nowrap gap-1 md:gap-3 text-sm text-[#ffffffbb] md:mt-3">
              <span className="flex gap-1 items-center">
                <FaLocationDot /> {removeDoubleQuotes(collegeData.collegeDetails.city_name || 'coming soon')}
              </span>
              <span className="flex gap-1 items-center">
                <FaBookmark /> {removeDoubleQuotes(collegeData.collegeDetails.approved_by || 'coming soon')}
              </span>
              <span className="flex gap-1 items-center">
                <BsPinFill /> Estd. {removeDoubleQuotes(collegeData.collegeDetails.established_year || 'coming soon' )}
              </span>
              <span className="flex gap-1 items-center">
                <FaRegStar /> {removeDoubleQuotes(collegeData.collegeDetails.type_of_institute || 'coming soon')}
              </span>
              <span className="flex gap-1 items-center">
                <PiRankingLight /> Ranked {removeDoubleQuotes(collegeData.collegeDetails.display_rank || 'coming soon')} B. Tech by The Teek 2025
              </span>
            </p>

            <CollegeDetailsBannerStar object={parseInt((collegeData.collegeDetails.rating || 4.5))} />

            <p className=" capitalize font-semibold text-md mt-1">
              1352 reviews
            </p>
          </div>
        </div>
      </div>
      <DetailsTabs object={collegeDetailsTabs} active={active} />
      <div className=" both-side-padding !container mx-auto gap-5 flex flex-col md:flex-row mt-3 ">
        <div className=" md:flex-1 md:max-w-[72%] pb-6  rounded-lg bg-white">
          <CollegeDetailsTabContent collegeData={collegeData} />
        </div>
        <div className=" md:w-[28%] ">
          <div className=" py-3 rounded-lg bg-[var(--college-card-bg-color)]">
            <h3 className="text-lg font-raleway font-bold px-2">
              Trending News
            </h3>
            <CollegeDetailsNews object={trendingNews} />
          </div>
          <div className=" py-3 mt-5 rounded-lg bg-[var(--college-card-bg-color)]">
            <h3 className="text-lg font-raleway font-bold px-2">
              Popular News
            </h3>
            <CollegeDetailsNews object={popularNews} />
          </div>
          <div className=" py-3 mt-5 rounded-lg bg-[var(--college-card-bg-color)]">
            <h3 className="text-lg font-raleway font-bold px-2">Categories</h3>
            <div className="flex  gap-2 px-2 flex-wrap mt-2">
              {categories.map((category, index) => (
                <SmButton key={index} object={category} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  
  );
};

export default CollegeDetails;
