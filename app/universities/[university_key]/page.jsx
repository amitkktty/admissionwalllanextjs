import dynamic from 'next/dynamic';

// Dynamically import components
const CollegeDetailsNews = dynamic(() => import("@/components/CollegeDetailsNews"));
const CollegeDetailsBannerStar = dynamic(() => import("@/app/colleges/CollegeDetailsBannerStar"));
const DetailsTabs = dynamic(() => import("@/components/MajorComponents/DetailsTabs"));
const UnivarsityDetailsTabContent = dynamic(() => import("../UnivarsityDetailsTabContent"));

// Regular imports for other modules
import { BsPinFill } from "react-icons/bs";
import { FaLocationDot } from "react-icons/fa6";
import { PiRankingLight } from "react-icons/pi";

const CollegeDetails = ({ params }) => {

  const trendingNews = [
    {
      img: "https://example.com/jnu1.jpg",
      title: "JNU Announces New Research Fellowships for 2025",
      date: "07 January 2025",
      time: "10:30 AM",
    },
    {
      img: "https://example.com/jnu2.jpg",
      title: "JNU Hosts International Conference on Climate Change",
      date: "05 January 2025",
      time: "4:00 PM",
    },
    {
      img: "https://example.com/jnu3.jpg",
      title: "JNU Students Win National Debate Championship",
      date: "03 January 2025",
      time: "3:15 PM",
    },
    {
      img: "https://example.com/jnu4.jpg",
      title: "New Centre for Artificial Intelligence Inaugurated at JNU",
      date: "31 December 2024",
      time: "11:00 AM",
    },
    {
      img: "https://example.com/jnu5.jpg",
      title: "JNU Faculty Publishes Breakthrough Study in Genomics",
      date: "28 December 2024",
      time: "2:45 PM",
    },
    {
      img: "https://example.com/jnu6.jpg",
      title: "JNU Ranks Among Top Global Universities in Social Sciences",
      date: "25 December 2024",
      time: "9:30 AM",
    },
    {
      img: "https://example.com/jnu7.jpg",
      title: "JNU Hosts Cultural Fest with Participation from 50+ Universities",
      date: "22 December 2024",
      time: "5:30 PM",
    },
    {
      img: "https://example.com/jnu8.jpg",
      title: "JNU's Startup Incubator Sees Record Funding in 2024",
      date: "18 December 2024",
      time: "1:15 PM",
    },
    {
      img: "https://example.com/jnu9.jpg",
      title: "JNU Library Expands Digital Resources for Students",
      date: "12 December 2024",
      time: "10:00 AM",
    },
    {
      img: "https://example.com/jnu10.jpg",
      title: "JNU Alumni Network Celebrates 50 Years of Excellence",
      date: "08 December 2024",
      time: "6:00 PM",
    },
  ];

  const popularNews = [
    {
      img: "https://example.com/popular1.jpg",
      title: "India's Chandrayaan-3 Successfully Lands on the Moon",
      date: "23 August 2024",
      time: "1:45 PM",
    },
    {
      img: "https://example.com/popular2.jpg",
      title: "Global Leaders Meet to Address Climate Change at COP30",
      date: "15 December 2024",
      time: "9:00 AM",
    },
    {
      img: "https://example.com/popular3.jpg",
      title: "FIFA World Cup 2026 Schedule Announced",
      date: "10 January 2025",
      time: "12:00 PM",
    },
    {
      img: "https://example.com/popular4.jpg",
      title: "Breakthrough in Cancer Research by International Scientists",
      date: "05 January 2025",
      time: "3:30 PM",
    },
    {
      img: "https://example.com/popular5.jpg",
      title: "Tech Giant Launches Revolutionary AI Tool",
      date: "02 January 2025",
      time: "10:15 AM",
    },
    {
      img: "https://example.com/popular6.jpg",
      title: "Stock Markets Hit All-Time High Amid Economic Optimism",
      date: "30 December 2024",
      time: "2:00 PM",
    },
    {
      img: "https://example.com/popular7.jpg",
      title: "Historic Peace Treaty Signed Between Two Nations",
      date: "25 December 2024",
      time: "11:00 AM",
    },
    {
      img: "https://example.com/popular8.jpg",
      title: "New Breakthrough in Renewable Energy Technology",
      date: "20 December 2024",
      time: "4:45 PM",
    },
    {
      img: "https://example.com/popular9.jpg",
      title: "World’s Tallest Building Opens to Public",
      date: "15 December 2024",
      time: "6:30 PM",
    },
    {
      img: "https://example.com/popular10.jpg",
      title: "Olympics 2024: Highlights and Record-Breaking Moments",
      date: "10 December 2024",
      time: "8:00 PM",
    },
  ];

  const universityDetailsTabs = [
    "Info",
    "Course & Fee",
    "Placement",
    "Ranking",
    "Review",
  ];
  return (
    <>
   
      <div className="h-[250px] md:h-[351px] relative">
        <img loading="lazy"
          src="/Banner-img/college-details.png"
          alt="banner img"
          className="w-full h-full object-cover absolute top-0 left-0  "
        />
        <div className="absolute h-full w-full bg-[var(--banner-bg-color)] flex flex-col text-white justify-center items-center">
          <div className=" both-side-padding !container mx-auto flex md:items-start items-center flex-col  ">
            <h1 className="md:text-5xl text-2xl text-center md:text-start font-bold font-raleway">
            Jawaharlal Nehru University (JNU)
            </h1>
            <p className="flex flex-wrap justify-center mt-2 -mb-3 md:mb-0 md:flex-nowrap gap-1 md:gap-3 text-sm text-[#ffffffbb] md:mt-3">
              <span className="flex gap-1 items-center">
                <FaLocationDot /> Delhi
              </span>
              <span className="flex gap-1 items-center">
                <BsPinFill /> Estd. 1802
              </span>
              <span className="flex gap-1 items-center">
                <PiRankingLight /> Ranked 38 B. Tech by The Teek 2019
              </span>
            </p>

            <CollegeDetailsBannerStar object={3.9} />

            <p className=" capitalize font-semibold text-md mt-1">
              5552 reviews
            </p>
          </div>
        </div>
      </div>
      {/* <div className="relative h-[280px] md:h-[380px] bg-gradient-to-l from-blue-100 via-[var(--h-bg-color)] to-[var(--active-color)]">
        <div className="absolute inset-0 bg-black/20 rounded-lg"></div>

        <div className="relative z-10 h-full w-full flex flex-col text-white justify-center items-center">
          <div className="both-side-padding container mx-auto flex flex-col md:flex-row items-center gap-10">
            <div className="text-center md:text-left">
              <h1 className="md:text-5xl text-2xl font-bold font-raleway">
                Jawaharlal Nehru University (JNU)
              </h1>

              <p className="flex flex-wrap justify-center md:justify-start mt-3 gap-2 text-sm text-[#ffffffbb]">
                <span className="flex gap-1 items-center">
                  <FaLocationDot className="text-red-400" /> Delhi
                </span>
                <span className="flex gap-1 items-center">
                  <BsPinFill className="text-yellow-400" /> Estd. 1802
                </span>
                <span className="flex gap-1 items-center">
                  <PiRankingLight className="text-green-400" /> Ranked 38 B.
                  Tech by The Teek 2019
                </span>
              </p>

              <CollegeDetailsBannerStar object={3.9} />

              <p className="capitalize font-semibold text-md mt-1">
                5,552 reviews
              </p>
            </div>

            <div className="relative">
              <div className="relative w-[250px] md:w-[320px] h-[250px] md:h-[320px] overflow-hidden group perspective-[0px]">
                <div className="absolute inset-0 rounded-[30px] bg-gradient-to-r from-purple-400 to-blue-500 p-[5px]">
                  <div className="h-full w-full rounded-[30px] bg-white/10 backdrop-blur-md"></div>
                </div>

                <img loading="lazy"
                  src="/test/1.png"
                  alt="JNU Campus"
                  className="w-full h-full object-contain absolute bottom-0 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110 group-hover:translate-y-4 group-hover:translate-x-4"
                />
              </div>

              <div className="absolute -top-4 -right-4 w-12 h-12 bg-pink-500 rounded-full blur-xl opacity-50 animate-pulse"></div>
              <div className="absolute bottom-2 -left-4 w-10 h-10 bg-cyan-500 rounded-full blur-lg opacity-60 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div> */}

      <DetailsTabs object={universityDetailsTabs} />
      <div className=" both-side-padding overflow-visible !container mx-auto gap-5 flex flex-col md:flex-row mt-3 ">
        <div className=" md:flex-1 md:max-w-[72%] pb-6  rounded-lg bg-white">
          <UnivarsityDetailsTabContent />
        </div>
        <div className=" md:w-[35%] lg:w-[28%] md:h-full md:max-h-[calc(100vh-125px)] md:overflow-hidden md:overflow-y-auto md:sticky md:top-[125px] md:z-10">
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
        </div>
      </div>
    </>
  );
};

export default CollegeDetails;
