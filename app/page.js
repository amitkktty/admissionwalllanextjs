import PopularCollegeCourses from "@/components/CombinedDetails/PopularCollegeCourses";
import PopularCollegesFilled from "@/components/CombinedDetails/PopularCollegesFilled";
import DetailsVIdeoIndex from "@/components/DetailsVIdeoIndex";
import GetInTouch from "@/components/GetInTouch";
import HeroBottomCarsouel from "@/components/HeroBottomCarsouel";
import CollegeCardSlide from "@/components/MajorComponents/CollegeCardSlide";
import CountryFreeCounselling from "@/components/MajorComponents/CountryFreeCounselling";
import ExamPreParationSlide from "@/components/MajorComponents/ExamPreParationSlide";
import Hero from "@/components/MajorComponents/Hero";
import KnowMoreSection from "@/components/MajorComponents/KnowMoreSection";
import News from "@/components/MajorComponents/News";
import PopularCitySlide from "@/components/MajorComponents/PopularCitySlide";
import Testimonial from "@/components/MajorComponents/Testimonial";
import VisualStorySection from "@/components/MajorComponents/VisualStorySection";
import WhatWeProvide from "@/components/MajorComponents/WhatWeProvide";
import SmButton from "@/components/SmButton";
import HeroSlider from "@/components/test/HeroSlider";
import TrendingCourses from "@/components/TrendingCourses";
import TrendingExams from "@/components/TrendingExams";
import Link from "next/link";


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
      id: "1",
      des: "IIT Patna has recently introduced a comprehensive AI-based curriculum designed for undergraduate students. This initiative aims to prepare students for the evolving demands of the tech industry, focusing on machine learning, deep learning, and real-world applications.",
      img: "https://images.pexels.com/photos/1369476/pexels-photo-1369476.jpeg?auto=compress&cs=tinysrgb&w=600",
      date: "2025-01-23",
      time: "10:00 AM",
      category: "Education",
    },
    {
      id: "2",
      des: "VIT Vellore continues to shine as one of the top private universities in India. Known for its cutting-edge research and innovation, the institution has recently established a dedicated center for renewable energy and sustainability studies.",
      img: "https://images.pexels.com/photos/1369476/pexels-photo-1369476.jpeg?auto=compress&cs=tinysrgb&w=600",
      date: "2025-01-22",
      time: "03:30 PM",
      category: "Research",
    },
    {
      id: "3",
      des: "Delhi University has announced its updated admission guidelines for the 2025 academic year. The revised process aims to streamline admissions through a centralized portal while emphasizing diversity and inclusivity in student intake.",
      img: "https://images.pexels.com/photos/1369476/pexels-photo-1369476.jpeg?auto=compress&cs=tinysrgb&w=600",
      date: "2025-01-21",
      time: "12:45 PM",
      category: "Admissions",
    },
    {
      id: "4",
      des: "JNU students have once again showcased their technical expertise by winning the national robotics championship held in Bangalore. The winning team developed a fully autonomous robot designed for disaster response scenarios.",
      img: "https://images.pexels.com/photos/1369476/pexels-photo-1369476.jpeg?auto=compress&cs=tinysrgb&w=600",
      date: "2025-01-20",
      time: "05:15 PM",
      category: "Achievements",
    },
    {
      id: "5",
      des: "Lalit Narayan Mithila University (LNMU) has launched a new scholarship program aimed at supporting economically disadvantaged students. This program is expected to benefit over 1,000 students annually, providing both financial aid and mentorship opportunities.",
      img: "https://images.pexels.com/photos/1369476/pexels-photo-1369476.jpeg?auto=compress&cs=tinysrgb&w=600",
      date: "2025-01-19",
      time: "09:30 AM",
      category: "Scholarship",
    },
    {
      id: "6",
      des: "BITS Pilani has partnered with leading tech companies to conduct advanced research in semiconductor technology. This collaboration aims to boost India’s capabilities in microchip production and establish the university as a global hub for semiconductor innovation.",
      img: "https://images.pexels.com/photos/1369476/pexels-photo-1369476.jpeg?auto=compress&cs=tinysrgb&w=600",
      date: "2025-01-18",
      time: "11:00 AM",
      category: "Technology",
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

  const visualStory = {
    title: "Journey Through College Life", // The main title of the story
    description:
      "Experience the milestones and memories of college life through this engaging visual story. From admission to graduation, explore every step of the journey.", // A brief description
    sections: [
      {
        id: 1,
        title: "Admission Day", // Section title
        subtitle: "The Beginning of a New Chapter", // Optional subtitle
        image:
          "https://example.com/images/admission-day.jpg", // URL for the section's main image
        video: "https://example.com/videos/admission-day.mp4", // Optional video for this section
        content:
          "Starting college is an exciting journey. The first day is filled with emotions—meeting new friends, exploring the campus, and imagining the future ahead.",
        animation: "fade-in", // Optional animation for how the section appears
      },
      {
        id: 2,
        title: "Campus Life",
        subtitle: "Living the Dream",
        image: "https://example.com/images/campus-life.jpg",
        video: null, // No video for this section
        content:
          "From late-night group studies to cultural festivals, campus life is where memories are made. The friendships and experiences shape your personality forever.",
        animation: "slide-up",
      },
      {
        id: 3,
        title: "Exams and Challenges",
        subtitle: "Overcoming Obstacles",
        image: "https://example.com/images/exams.jpg",
        video: "https://example.com/videos/exams.mp4",
        content:
          "Every student faces challenges, from tough exams to balancing academics with extracurriculars. These moments test your resilience and determination.",
        animation: "zoom-in",
      },
      {
        id: 4,
        title: "Graduation Day",
        subtitle: "A Proud Moment",
        image: "https://example.com/images/graduation.jpg",
        video: null,
        content:
          "The culmination of years of hard work and dedication. Graduation is not just the end but a new beginning to a world of opportunities.",
        animation: "fade-in-up",
      },
    ],
    theme: {
      primaryColor: "#11235A", // Customizable theme color
      font: "Raleway, sans-serif", // Font for the story
    },
    callToAction: {
      text: "Start Your Journey Now", // CTA text
      link: "/apply", // Link to the next step (e.g., application or signup page)
    },
  };
  

  return (
    <>
      <Hero />
      {/* <HeroSlider/> */}
      <div className="  -mt-10  both-side-padding !container mx-auto">
        <HeroBottomCarsouel object={data} />
      </div>
      <div className="py-5  both-side-padding !container mx-auto">
        <h2 className="text-xl py-5  font-bold">Top Colleges</h2>
        <PopularCollegeCourses />
        <PopularCollegesFilled />
        <h2 className="text-xl mt-5 pt-5 mb-2  font-bold">Popular City</h2>
        <PopularCitySlide />

        <div className="grid my-6 lg:grid-cols-2 py-5 pt-8 justify-between">
          <div className="flex gap-8 flex-col">
            <div className=" max-w-[544px] bg-[var(--lighter-bg-color)] p-4 rounded-lg h-full">
              <TrendingCourses />
            </div>
            <div className="max-w-[544px] bg-[var(--lighter-bg-color)] p-4 rounded-lg h-full">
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
      {/* <VisualStorySection visualStory={visualStory} /> */}
      
      <KnowMoreSection />
      <DetailsVIdeoIndex/>
      <div className="  mt-4 both-side-padding !container mx-auto">
        {/* <Timeline/> */}
        <h2 className="text-xl mb-5  font-bold">
          <span className="border-b-2 border-black">What</span> We Provide
        </h2>
        <WhatWeProvide />
      </div>

      <div className="bg-[url('/Others/wave-effect.png')] w-full object-cover  pt-12 pb-5 ">
        <div className="!container both-side-padding mx-auto">
          <h2 className="text-xl mb-5  font-bold">
            <span className="border-b-2 border-black">Exam</span> Preparation
          </h2>
          <ExamPreParationSlide />
        </div>
      </div>
      <div className=" both-side-padding !container mx-auto">
        <Testimonial />
      </div>

      {/* Study abroad */}
      {/* <div className="bg-[var(--light-green-color)] mt-15 pt-3">
        <div className=" both-side-padding !container mx-auto">
          <h2 className="text-xl mb-2  font-bold">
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
      </div> */}
      <div className=" mt-5 both-side-padding !container mx-auto">
        <h2 className="text-xl mb-5  font-bold">
          <span className="border-b-2 border-black">Latest</span> News
        </h2>
        <News object={news} />
      </div>
      <div className="custom-bg mt-16  ">
        <div className=" flex justify-between !container both-side-padding mx-auto">
          <img
            src="/Others/free-counselling-left-area.png"
            alt=""
            className="lg:h-[220px] md:h-[200px] h-0"
          />
          <div className="lg:w-[47%] md:w-[35%] py-6">
            <h3 className=" font-bold text-lg uppercase text-white">
              <span className=" border-b-2 border-white">
                Personalized College
              </span>{" "}
              Counseling for Your Future
            </h3>
            <p className=" text-sm text-white  font-sans">
              Find the perfect college to match your goals and aspirations with
              our expert counseling services. From understanding your strengths
              and interests to recommending the best-fit colleges, we guide you
              every step of the way. Explore tailored advice on programs,
              scholarships, application strategies, and more to make your
              college journey stress-free and successful!
            </p>
            <button className=" text-sm font-semibold   text-white hover:font-semibold mt-3 shadow-xl rounded-lg border hover:scale-95  py-2 px-3 transition-all duration-300 ease-in-out ">
              Free Counselling
            </button>
          </div>
        </div>
      </div>
      {/* Country Freecouselling */}
      <div className=" bg-[var(--lighter-bg-color)]">
        <div className=" py-10 both-side-padding !container mx-auto">
          <CountryFreeCounselling />
        </div>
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
