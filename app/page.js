import PopularCollegesFilled from "@/components/CombinedDetails/PopularCollegesFilled";
import HeroBottomCarsouel from "@/components/HeroBottomCarsouel";
import CollegeCardSlide from "@/components/MajorComponents/CollegeCardSlide";
import CountryFreeCounselling from "@/components/MajorComponents/CountryFreeCounselling";
import ExamPreParationSlide from "@/components/MajorComponents/ExamPreParationSlide";
import Hero from "@/components/MajorComponents/Hero";
import KnowMoreSection from "@/components/MajorComponents/KnowMoreSection";
import News from "@/components/MajorComponents/News";
import PopularCitySlide from "@/components/MajorComponents/PopularCitySlide";
import Testimonial from "@/components/MajorComponents/Testimonial";
import WhatWeProvide from "@/components/MajorComponents/WhatWeProvide";
import SmButton from "@/components/SmButton";
import TrendingCourses from "@/components/TrendingCourses";
import TrendingExams from "@/components/TrendingExams";

const page = () => {
  const CourseName = [
    "All",
    "B.Tech",
    "M. Tech",
    "B.Arch",
    "B.Tech+M.Tech",
    "Diploma",
    "B.Sc",
    "MBA",
    "BBA",
    "MCA",
    "B.Tech",
    "M. Tech",
    "B.Arch",
    "B.Tech+M.Tech",
    "Diploma",
    "B.Sc",
    "MBA",
    "BBA",
    "MCA",
  ];
  const popularColleges = [
    {
      name: "Indian Institute of Technology Bombay (IIT Bombay)",
      logoUrl: "iit-bombay-logo.jpg",
      rating: 9.8,
      popularCourse: "Computer Science and Engineering",
      courseFee: 250000,
      reviewCount: 12500,
      location: "Mumbai, Maharashtra",
      approvedBy: "UGC, AICTE",
      establishedIn: 1958,
      collegeImg: "iit-bombay-campus.jpg",
      description:
        "A premier engineering institution in India known for its academic excellence and innovation.",
    },
    {
      name: "St. Stephen's College",
      logoUrl: "st-stephens-logo.jpg",
      rating: 9.5,
      popularCourse: "Economics (Hons.)",
      courseFee: 50000,
      reviewCount: 8500,
      location: "Delhi",
      approvedBy: "UGC",
      establishedIn: 1881,
      collegeImg: "st-stephens-campus.jpg",
      description:
        "A prestigious college offering world-class education in arts and sciences.",
    },
    {
      name: "Indian School of Business (ISB)",
      logoUrl: "isb-logo.jpg",
      rating: 9.6,
      popularCourse: "MBA",
      courseFee: 3000000,
      reviewCount: 6700,
      location: "Hyderabad, Telangana",
      approvedBy: "AACSB, EQUIS",
      establishedIn: 2001,
      collegeImg: "isb-campus.jpg",
      description:
        "A globally recognized business school offering cutting-edge management programs.",
    },
    {
      name: "National Law School of India University (NLSIU)",
      logoUrl: "nlsiu-logo.jpg",
      rating: 9.4,
      popularCourse: "BA LLB (Hons.)",
      courseFee: 200000,
      reviewCount: 9400,
      location: "Bengaluru, Karnataka",
      approvedBy: "UGC, BCI",
      establishedIn: 1987,
      collegeImg: "nlsiu-campus.jpg",
      description:
        "The premier institution for legal education in India with excellent placement opportunities.",
    },
    {
      name: "Loyola College",
      logoUrl: "loyola-logo.jpg",
      rating: 9.2,
      popularCourse: "B.Sc. Computer Science",
      courseFee: 40000,
      reviewCount: 7800,
      location: "Chennai, Tamil Nadu",
      approvedBy: "UGC, NAAC",
      establishedIn: 1925,
      collegeImg: "loyola-campus.jpg",
      description:
        "One of the best arts and science colleges in India with a focus on quality education.",
    },
  ];
  const trendingExams = [
    "GRE",
    "GMAT",
    "SAT",
    "ACT",
    "IELTS",
    "TOEFL",
    "JEE",
    "NEET",
    "CAT",
    "GATE",
    "CLAT",
    "UPSC",
    "SSC",
    "IBPS",
    "RRB",
    "AWS",
    "CCNA",
    "CEH",
    "CISSP",
    "PMP",
    "CPA",
    "CFA",
    "LSAT",
    "MCAT",
  ];
  const trendingCollegeDegrees = [
    "BTech",
    "MTech",
    "BEE",
    "MEE",
    "BCE",
    "MCE",
    "BME",
    "MME",
    "BCA",
    "MCA",
    "BTech-CS",
    "MTech-CS",
    "BSE",
    "BBA",
    "MBA",
    "BCom",
    "MCom",
    "MBBS",
    "BDS",
    "BAMS",
  ];

  const data = [
    {
      num: 24,
      des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      num: 14,
      des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      num: 10,
      des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      num: 2,
      des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      num: 20,
      des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      num: 29,
      des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
  ];
  const news = [
    {
      title: "College Fest 2024: A Grand Celebration",
      date: "2024-12-13",
      imgUrl: "images/news_2.jpg",
      description: "A grand event celebrating culture and education.",
      category: "college",
    },
    {
      title: "New Sports Facility Opens in Town",
      date: "2024-12-11",
      imgUrl: "images/news_9.jpg",
      description: "Providing opportunities for the next generation.",
      category: "college",
    },
    {
      title: "Art Exhibition Highlights Local Talent",
      date: "2024-11-23",
      imgUrl: "images/news_7.jpg",
      description: "An artistic journey showcasing incredible talent.",
      category: "college",
    },
    {
      title: "Government Launches Digital Initiative",
      date: "2024-11-28",
      imgUrl: "images/news_6.jpg",
      description: "Pioneers team up for a brighter future.",
      category: "counselling",
    },
    {
      title: "Startup Wins Prestigious Award",
      date: "2024-11-30",
      imgUrl: "images/news_2.jpg",
      description: "Pioneers team up for a brighter future.",
      category: "counselling",
    },
    {
      title: "Art Exhibition Highlights Local Talent",
      date: "2024-12-09",
      imgUrl: "images/news_4.jpg",
      description: "An artistic journey showcasing incredible talent.",
      category: "counselling",
    },
    {
      title: "Tech Giants Announce Collaboration",
      date: "2024-12-05",
      imgUrl: "images/news_4.jpg",
      description: "Pioneers team up for a brighter future.",
      category: "counselling",
    },
    {
      title: "Major Breakthrough in AI Technology",
      date: "2024-11-30",
      imgUrl: "images/news_2.jpg",
      description: "Experts share valuable advice for students.",
      category: "counselling",
    },
    {
      title: "Counseling Sessions: Tips for Students",
      date: "2024-12-14",
      imgUrl: "images/news_7.jpg",
      description: "Innovators achieve remarkable milestones.",
      category: "college",
    },
    {
      title: "Counseling Sessions: Tips for Students",
      date: "2024-11-28",
      imgUrl: "images/news_6.jpg",
      description: "Innovators achieve remarkable milestones.",
      category: "counselling",
    },
    {
      title: "Expert Advice for Students",
      date: "2024-12-11",
      imgUrl: "images/news_9.jpg",
      description: "Innovators achieve remarkable milestones.",
      category: "counselling",
    },
    {
      title: "Counseling Sessions: Tips for Students",
      date: "2024-11-30",
      imgUrl: "images/news_2.jpg",
      description: "Innovators achieve remarkable milestones.",
      category: "counselling",
    },
    {
      title: "Expert Advice for Students",
      date: "2024-12-14",
      imgUrl: "images/news_7.jpg",
      description: "Innovators achieve remarkable milestones.",
      category: "counselling",
    },
    {
      title: "Expert Advice for Students",
      date: "2024-12-11",
      imgUrl: "images/news_9.jpg",
      description: "Innovators achieve remarkable milestones.",
      category: "counselling",
    },
    {
      title: "Counseling Sessions: Tips for Students",
      date: "2024-11-30",
      imgUrl: "images/news_2.jpg",
      description: "Innovators achieve remarkable milestones.",
      category: "counselling",
    },
    {
      title: "Expert Advice for Students",
      date: "2024-12-14",
      imgUrl: "images/news_7.jpg",
      description: "Innovators achieve remarkable milestones.",
      category: "counselling",
    },
    {
      title: "Counseling Sessions: Tips for Students",
      date: "2024-12-11",
      imgUrl: "images/news_9.jpg",
      description: "Innovators achieve remarkable milestones.",
      category: "counselling",
    },
    {
      title: "Expert Advice for Students",
      date: "2024-11-30",
      imgUrl: "images/news_2.jpg",
      description: "Innovators achieve remarkable milestones.",
      category: "counselling",
    },
    {
      title: "Expert Advice for Students",
      date: "2024-12-14",
      imgUrl: "images/news_7.jpg",
      description: "Innovators achieve remarkable milestones.",
      category: "counselling",
    },
    {
      title: "Counseling Sessions: Tips for Students",
      date: "2024-12-11",
      imgUrl: "images/news_9.jpg",
      description: "Innovators achieve remarkable milestones.",
      category: "counselling",
    },
    {
      title: "Expert Advice for Students",
      date: "2024-11-30",
      imgUrl: "images/news_2.jpg",
      description: "Innovators achieve remarkable milestones.",
      category: "counselling",
    },
    {
      title: "Expert Advice for Students",
      date: "2024-12-14",
      imgUrl: "images/news_7.jpg",
      description: "Innovators achieve remarkable milestones.",
      category: "counselling",
    },
    {
      title: "Counseling Sessions: Tips for Students",
      date: "2024-12-11",
      imgUrl: "images/news_9.jpg",
      description: "Innovators achieve remarkable milestones.",
      category: "counselling",
    },
    {
      title: "Expert Advice for Students",
      date: "2024-11-30",
      imgUrl: "images/news_2.jpg",
      description: "Innovators achieve remarkable milestones.",
      category: "counselling",
    },
    {
      title: "Breaking News: Innovations in Technology",
      date: "2024-12-19",
      imgUrl: "images/today_1.jpg",
      description: "Discover groundbreaking advancements reshaping our future.",
      category: "today",
    },
    {
      title: "Economic Growth Forecast Released",
      date: "2024-12-19",
      imgUrl: "images/today_2.jpg",
      description: "Experts predict steady growth for the coming year.",
      category: "today",
    },
    {
      title: "New Art Museum Opens in Downtown",
      date: "2024-12-19",
      imgUrl: "images/today_3.jpg",
      description:
        "A celebration of creativity and culture in the heart of the city.",
      category: "today",
    },
    {
      title: "Health Tips for the Winter Season",
      date: "2024-12-19",
      imgUrl: "images/today_4.jpg",
      description: "Stay healthy and active during the colder months.",
      category: "today",
    },
    {
      title: "Major Sports Event Draws Crowds",
      date: "2024-12-19",
      imgUrl: "images/today_5.jpg",
      description: "Fans gather to witness thrilling sports action.",
      category: "today",
    },
    {
      title: "Local Startup Raises Millions in Funding",
      date: "2024-12-19",
      imgUrl: "images/today_6.jpg",
      description: "Innovation and determination lead to success.",
      category: "today",
    },
    {
      title: "Environmental Awareness Campaign Launches",
      date: "2024-12-19",
      imgUrl: "images/today_7.jpg",
      description: "Communities come together to protect the planet.",
      category: "today",
    },
    {
      title: "Education Reforms Announced",
      date: "2024-12-19",
      imgUrl: "images/today_8.jpg",
      description: "New policies aim to improve student outcomes nationwide.",
      category: "today",
    },
    {
      title: "Tech Giants Reveal Latest Gadgets",
      date: "2024-12-19",
      imgUrl: "images/today_9.jpg",
      description: "Cutting-edge technology unveiled at the annual expo.",
      category: "today",
    },
    {
      title: "Community Celebrates Cultural Festival",
      date: "2024-12-19",
      imgUrl: "images/today_10.jpg",
      description: "A vibrant showcase of tradition and heritage.",
      category: "today",
    },
  ];
  const indiaPopularCities = [
    {
      name: "Mumbai",
      img: "pune.png",
      colleges: 125,
    },
    {
      name: "Delhi",
      img: "delhi.png",
      colleges: 150,
    },
    {
      name: "Bengaluru",
      img: "bengaluru.png",
      colleges: 140,
    },
    {
      name: "Chennai",
      img: "chennai.png",
      colleges: 110,
    },
    {
      name: "Kolkata",
      img: "delhi.png",
      colleges: 95,
    },
    {
      name: "Hyderabad",
      img: "hyderabad.png",
      colleges: 130,
    },
    {
      name: "Pune",
      img: "pune.png",
      colleges: 105,
    },
    {
      name: "Ahmedabad",
      img: "bengaluru.png",
      colleges: 90,
    },
    {
      name: "Jaipur",
      img: "delhi.png",
      colleges: 85,
    },
    {
      name: "Lucknow",
      img: "chennai.png",
      colleges: 80,
    },
  ];

  return (
    <>
      <Hero />
      <div className="  -mt-10  both-side-padding !container mx-auto">
        <HeroBottomCarsouel object={data} />
      </div>
      <div className="  both-side-padding !container mx-auto">
        <h2 className="text-xl mt-3 mb-2 font-raleway font-bold">
          Top Colleges
        </h2>
        <div className="flex mb-3 gap-2 overflow-x-auto scrollbar-hide">
          {CourseName.map((course, index) => (
            <SmButton key={index} object={course} />
          ))}
        </div>
        <PopularCollegesFilled/>
        <h2 className="text-xl mt-5 mb-2 font-raleway font-bold">
          Popular City
        </h2>
        <PopularCitySlide object={indiaPopularCities} />

        <div className="grid my-6 lg:grid-cols-2  justify-between">
          <div className="flex gap-5 flex-col">
            <div className=" max-w-[544px] bg-white shadow-lg border p-4 rounded-lg h-full">
              <TrendingCourses object={trendingCollegeDegrees} />
            </div>
            <div className="max-w-[544px] bg-white shadow-lg border p-4 rounded-lg h-full">
              <TrendingExams object={trendingExams} />
            </div>
          </div>
          <div className="hidden lg:flex justify-center items-center">
            <img
              src="/tranding-course-and-exam/r-side-img.png"
              alt=""
              className=" object-contain"
            />
          </div>
        </div>
      </div>
      <KnowMoreSection />
      <div className="  mt-4 both-side-padding !container mx-auto">
        {/* <Timeline/> */}
        <h2 className="text-xl mb-5 font-raleway font-bold">
          <span className="border-b-2 border-black">What</span> We Provide
        </h2>
        <WhatWeProvide />
      </div>

      <div className="bg-[url('/Others/wave-effect.png')] w-full object-cover  pt-12 pb-5 ">
        <div className="!container both-side-padding mx-auto">
          <h2 className="text-xl mb-5 font-raleway font-bold">
            <span className="border-b-2 border-black">Exam</span> Preparation
          </h2>
          <ExamPreParationSlide />
        </div>
      </div>
      <div className=" both-side-padding !container mx-auto">
        <Testimonial />
      </div>

      {/* Study abroad */}
      <div className="bg-[var(--light-green-color)] mt-5 pt-3">
        <div className=" both-side-padding !container mx-auto">
          <h2 className="text-xl mb-2 font-raleway font-bold">
            <span className="border-b-2 border-black">Study</span> Abroad !
          </h2>
          <img
            src="/Others/countries.png"
            alt=""
            className=" md:h-[85vh] object-contain w-full"
          />
        </div>
        <div className="flex items-center justify-center pb-4">
          <button className=" bg-[var(--h-bg-color)] rounded-lg text-white py-2 px-3 text-sm font-semibold hover:bg-[var(--active-color)] hover:scale-95 transition-all duration-300 ease-in-out">
            Explore All Countries
          </button>
        </div>
      </div>
      <div className=" mt-5 both-side-padding !container mx-auto">
        <h2 className="text-xl mb-5 font-raleway font-bold">
          <span className="border-b-2 border-black">Latest</span> News
        </h2>
        <News object={news} />
      </div>
      <div className="custom-bg mt-5  py-2">
        <div className=" flex justify-between !container both-side-padding mx-auto">
          <img
            src="/Others/free-counselling-left-area.png"
            alt=""
            className="lg:h-[220px] md:h-[200px] h-0"
          />
          <div className="lg:w-[47%] md:w-[35%]">
            <h3 className=" uppercase font-raleway font-bold text-lg text-[var(--brown-color)]">
              Lorem
            </h3>
            <p className=" text-sm text-white  font-sans">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Minus
              perspiciatis dolor natus quo, Lorem, ipsum dolor sit amet
              consectetur adipisicing elit. Praesentium sequi quo veritatis
              dolorem nostrum. Impedit et in dicta expedita sed. veritatis rem
              blanditiis totam reiciendis cum labore quaerat dolores placeat
              molestias eum quis quas omnis minima accusamus praesentium veniam
              ducimus libero saepe? Dignissimos ducimus laboriosam quisquam et
              nobis! Culpa consequatur illo possimus cupiditate aspernatur
              distinctio.
            </p>
            <button className=" text-sm font-semibold font-raleway  text-white hover:font-semibold mt-3 shadow-xl rounded-lg border hover:scale-95  py-2 px-3 transition-all duration-300 ease-in-out ">
              Free Counselling
            </button>
          </div>
        </div>
      </div>
      {/* Country Freecouselling */}
      <div className=" mt-5 both-side-padding !container mx-auto">
        <CountryFreeCounselling />
      </div>
      {/* Get In Touch */}
      {/* <div className="bg-[var(--brown-color)] py-3 text-white">
        <div className=" both-side-padding !container mx-auto ">
          <GetInTouch/>
        </div>
      </div> */}
      
    </>
  );
};

export default page;
