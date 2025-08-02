import dynamic from "next/dynamic";
import { getRequest } from "./helperFuncions";

const Hero = dynamic(() => import("@/components/MajorComponents/Hero"));
const HeroBottomCarsouel = dynamic(() =>
  import("@/components/HeroBottomCarsouel")
);
const DetailsVIdeoIndex = dynamic(() =>
  import("@/components/DetailsVIdeoIndex")
);
const KnowMoreSection = dynamic(() =>
  import("@/components/MajorComponents/KnowMoreSection")
);
const AdmissionProcessTimeLine = dynamic(() =>
  import("@/components/MajorComponents/AdmissionProcessTimeLine")
);
const MajorVerticalTimeline = dynamic(() =>
  import("@/components/MajorComponents/MajorVerticalTimeline")
);
const WhatWeProvide = dynamic(() =>
  import("@/components/MajorComponents/WhatWeProvide")
);
const PopularCitySlide = dynamic(() =>
  import("@/components/MajorComponents/PopularCitySlide")
);
const ExamPreParationSlide = dynamic(() =>
  import("@/components/MajorComponents/ExamPreParationSlide")
);
const CountryFreeCounselling = dynamic(() =>
  import("@/components/MajorComponents/CountryFreeCounselling")
);
const News = dynamic(() => import("@/components/MajorComponents/News"));
const Testimonial = dynamic(() =>
  import("@/components/MajorComponents/Testimonial")
);
const TrendingCourses = dynamic(() => import("@/components/TrendingCourses"));
const TrendingExams = dynamic(() => import("@/components/TrendingExams"));
const PopularCollegeCourses = dynamic(() =>
  import("@/components/CombinedDetails/PopularCollegeCourses")
);
const PopularCollegesFilled = dynamic(() =>
  import("@/components/CombinedDetails/PopularCollegesFilled")
);

export async function generateMetadata() {
  const frontend_url = process.env.NEXT_PUBLIC_FRONTEND_URL;
  const default_img = `${frontend_url}/meta_img/default.webp`;

  return {
    title: "AdmissionWala - Find Colleges, Courses, Exams & Admissions",
    description:
      "Explore top colleges, universities, courses, exams, admission updates, and career guidance in India & Abroad. Trusted by students and parents across the country.",
    keywords: [
      "admission wala",
      "college admission",
      "career guidance",
      "study abroad",
      "education portal",
      "top universities",
      "college comparison",
      "entrance exams",
      "scholarships",
      "career counseling",
      "student loan application",
      "study abroad consultants",
      "college application",
      "apply for student loan",
      "career coach",
      "how to apply for student loans",
      "career counseling for students",
      "career guidance for students",
      "career guidance after 12th",
      "career guidance after 10th",
      "study abroad scholarships",
      "mba abroad",
      "career coaching services",
      "admission guidance",
      "apply for college",
      "college admissions counselor",
      "certified career coach",
      "career guidance counselor",
      "degree online admission",
      "study abroad programs",
      "apply for online colleges",
      "study medicine abroad",
      "best career coaches",
      "professional career coach",
      "virtual career counseling",
      "university rankings",
      "top private universities in India",
      "online admission form",
      "top colleges in India",
    ],
    alternates: {
      canonical: frontend_url,
    },
    openGraph: {
      title: "AdmissionWala - Your Guide to College Admissions", // 49 characters

      description:
        "Explore colleges, courses, exams & scholarships. Compare and apply easily with AdmissionWala.", // 123 characters
      url: frontend_url,
      siteName: "AdmissionWala",
      images: [
        {
          url: default_img,
          width: 1200,
          height: 630,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: default_img,
      title: "AdmissionWala - Explore & Apply to Top Colleges",
      description:
        "All-in-one education portal for students and parents. Get admission updates, career counseling, and scholarship info at AdmissionWala.",
      images: [default_img],
    },
    robots: "index, follow",
    viewport: "width=device-width, initial-scale=1",
    icons: {
      icon: `${frontend_url}/favicon/icon.ico`,
    },
    other: {
      "theme-color": "#ffffff",
    },
  };
}

const page = async () => {
  const data = [
    {
      id: "1",
      des: "IIT Patna has recently introduced a comprehensive AI-based curriculum designed for undergraduate students. This initiative aims to prepare students for the evolving demands of the tech industry, focusing on machine learning, deep learning, and real-world applications.",
      img: "https://images.pexels.com/photos/1369476/pexels-photo-1369476.jpeg?auto=compress&cs=tinysrgb&w=600",
      date: "2025-01-23",
      time: "10:00 AM",
      category: "Education",
      author: "Dr. Ramesh Kumar",
    },
    {
      id: "2",
      des: "VIT Vellore continues to shine as one of the top private universities in India. Known for its cutting-edge research and innovation, the institution has recently established a dedicated center for renewable energy and sustainability studies.",
      img: "https://images.pexels.com/photos/1369476/pexels-photo-1369476.jpeg?auto=compress&cs=tinysrgb&w=600",
      date: "2025-01-22",
      time: "03:30 PM",
      category: "Research",
      author: "Prof. Anita Sharma",
    },
    {
      id: "3",
      des: "Delhi University has announced its updated admission guidelines for the 2025 academic year. The revised process aims to streamline admissions through a centralized portal while emphasizing diversity and inclusivity in student intake.",
      img: "https://images.pexels.com/photos/1369476/pexels-photo-1369476.jpeg?auto=compress&cs=tinysrgb&w=600",
      date: "2025-01-21",
      time: "12:45 PM",
      category: "Admissions",
      author: "Dr. Sanjay Mehta",
    },
    {
      id: "4",
      des: "JNU students have once again showcased their technical expertise by winning the national robotics championship held in Bangalore. The winning team developed a fully autonomous robot designed for disaster response scenarios.",
      img: "https://images.pexels.com/photos/1369476/pexels-photo-1369476.jpeg?auto=compress&cs=tinysrgb&w=600",
      date: "2025-01-20",
      time: "05:15 PM",
      category: "Achievements",
      author: "Ms. Priya Verma",
    },
    {
      id: "5",
      des: "Lalit Narayan Mithila University (LNMU) has launched a new scholarship program aimed at supporting economically disadvantaged students. This program is expected to benefit over 1,000 students annually, providing both financial aid and mentorship opportunities.",
      img: "https://images.pexels.com/photos/1369476/pexels-photo-1369476.jpeg?auto=compress&cs=tinysrgb&w=600",
      date: "2025-01-19",
      time: "09:30 AM",
      category: "Scholarship",
      author: "Dr. Vishal Pandey",
    },
    {
      id: "6",
      des: "BITS Pilani has partnered with leading tech companies to conduct advanced research in semiconductor technology. This collaboration aims to boost India’s capabilities in microchip production and establish the university as a global hub for semiconductor innovation.",
      img: "https://images.pexels.com/photos/1369476/pexels-photo-1369476.jpeg?auto=compress&cs=tinysrgb&w=600",
      date: "2025-01-18",
      time: "11:00 AM",
      category: "Technology",
      author: "Prof. Neha Kapoor",
    },
  ];

  const admissionTimeLine = [
    {
      title: "Registration",
      description:
        "Guide students in creating their accounts on the admission platform. Ensure they input accurate details for a smooth process.",
    },
    {
      title: "Application Form Review",
      description:
        "Assist students in filling out their application forms. Double-check for completeness and accuracy before submission.",
    },
    {
      title: "Document Verification",
      description:
        "Verify students' documents (mark sheets, ID proof, etc.) to ensure they meet the college’s admission requirements.",
    },
    {
      title: "Fee Payment Assistance",
      description:
        "Guide students through the secure online fee payment process. Ensure they keep a record of payment receipts for future reference.",
    },
    {
      title: "Final Confirmation",
      description:
        "After application review, confirm the student’s admission. Assist them with the final steps to secure their seat in the college.",
    },
  ];

  const latestNews = await getRequest("/news/list");
  const topExams = await getRequest("/exam/trending");
  const collegeCoursesList = await getRequest("/course/filter-for-college");

  return (
    <>
      <Hero />
      {/* <HeroSlider/> */}
      <div className="h-10 bg-[var(--h-bg-color)] w-screen"></div>
      <div
        data-aos="fade-up"
        className="  md:-mt-10 z-10 -mt-8  both-side-padding !container mx-auto"
      >
        <HeroBottomCarsouel object={latestNews.news} />
      </div>
      {/* <HeroTest/> */}
      {/* <SelectTest/> */}
      <div className="py-5  both-side-padding !container mx-auto">
        <h2 className="text-xl pb-5  font-bold">Top Colleges</h2>
        <PopularCollegeCourses collegeCoursesList={collegeCoursesList} />
        <PopularCollegesFilled />
        <h2 data-aos="fade-right" className="text-xl mt-5 pt-5 mb-2  font-bold">
          Popular City
        </h2>
        <PopularCitySlide />
        {/* <StoryTest/> */}

        <div className="grid my-6 lg:grid-cols-2 py-5 pt-8 justify-between">
          <div data-aos="fade-right" className="flex gap-8 flex-col">
            <div className=" max-w-[544px] bg-[var(--lighter-bg-color)] p-4 rounded-lg h-full">
              <TrendingCourses />
            </div>
            <div
              data-aos="fade-up"
              data-aos-delay="150"
              className="max-w-[544px] bg-[var(--lighter-bg-color)] p-4 rounded-lg h-full"
            >
              <TrendingExams />
            </div>
          </div>
          <div
            data-aos="fade-left"
            className="hidden lg:flex justify-center items-center"
          >
            <img
              loading="lazy"
              src="/tranding-course-and-exam/r-side-img.png"
              alt="Trending"
              className=" object-contain"
            />
          </div>
        </div>
      </div>
      {/* <VisualStorySection visualStory={visualStory} /> */}

      <KnowMoreSection />
      <DetailsVIdeoIndex />
      <div className="  my-5 both-side-padding !container mx-auto">
        <h2 data-aos="fade-right" className="text-xl mb-5  font-bold">
          <span className="">What</span> We Provide
        </h2>
        <WhatWeProvide />
      </div>
      <div className="bg-white my-5 ">
        <div className="both-side-padding  !container mx-auto py-5">
          <h2
            data-aos="fade-right"
            data-aos-delay="100"
            className="text-xl mb-5  font-bold"
          >
            <span className="">Admission Process</span>
          </h2>
          <div className="hidden md:block">
            <AdmissionProcessTimeLine object={admissionTimeLine} />
          </div>
          <div className=" md:hidden">
            <MajorVerticalTimeline object={admissionTimeLine} />
          </div>
        </div>
      </div>
      <div className="bg-[url('/Others/wave-effect.png')] w-full object-cover  pt-12 pb-5 ">
        <div
          data-aos="fade-up"
          className="!container both-side-padding mx-auto"
        >
          <h2
            data-aos="fade-right"
            data-aos-delay="100"
            className="text-xl mb-5  font-bold"
          >
            <span className="">Exam Preparation</span>
          </h2>
          <ExamPreParationSlide topExams={topExams.examList || topExams} />
        </div>
      </div>
      <div className=" both-side-padding !container mx-auto">
        <Testimonial />
      </div>

      {/* Study abroad */}
      {/* <div className="bg-[var(--light-green-color)] mt-15 pt-3">
        <div className=" both-side-padding !container mx-auto">
          <h2 className="text-xl mb-2  font-bold">
            <span className="">Study</span> Abroad !
          </h2>
          <img loading="lazy"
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
        <h2 data-aos="fade-right" className="text-xl mb-5  font-bold">
          <span className="">Latest</span> News
        </h2>
        <News />
      </div>
      <div data-aos="fade-up" className="custom-bg mt-16  ">
        <div className=" flex justify-between !container both-side-padding mx-auto">
          <img
            loading="lazy"
            data-aos="fade-right"
            src="/Others/free-counselling-left-area.png"
            alt="free counselling"
            className="lg:h-[220px] md:h-[200px] h-0"
          />
          <div data-aos="fade-left" className="lg:w-[47%] md:w-[35%] py-6">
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
            <button
              data-aos="fade-up"
              data-aos-delay="100"
              className=" text-sm font-semibold   text-white hover:font-semibold mt-3 shadow-xl rounded-lg border hover:scale-95  py-2 px-3 transition-all duration-300 ease-in-out "
            >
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
