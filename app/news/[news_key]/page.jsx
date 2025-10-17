import dynamic from 'next/dynamic';

// Dynamically import components
const CollegeDetailsNews = dynamic(() => import("@/components/CollegeDetailsNews"));
const CommentAndReply = dynamic(() => import("@/components/MajorComponents/CommentAndReply"));
const CommentForm = dynamic(() => import("@/components/MajorComponents/CommentForm"));
const DetailsTabs = dynamic(() => import("@/components/MajorComponents/DetailsTabs"));
const SocialShare = dynamic(() => import("@/components/MajorComponents/SocialShare"));
const TrendingCourses = dynamic(() => import("@/components/TrendingCourses"));
const TrendingExams = dynamic(() => import("@/components/TrendingExams"));
const Marquee = dynamic(() => import("@/components/ui/marquee"));

// Regular imports for other modules
import { formatString } from "@/app/helperFuncions";
import Link from "next/link";
import { SlDislike, SlLike } from "react-icons/sl";

const trendingNews = [
  {
    id: 1,
    title: "AICTE Updates B.Tech Curriculum for 2024",
    date: "2024-12-27",
    time: "10:30 AM",
    img: "https://example.com/images/news_1.jpg",
  },
  {
    id: 2,
    title: "IIT Bombay Opens Registration for TechFest 2024",
    date: "2024-12-25",
    time: "08:00 AM",
    img: "https://example.com/images/news_2.jpg",
  },
  {
    id: 3,
    title: "NIRF Rankings 2024: Top B.Tech Colleges Announced",
    date: "2024-12-20",
    time: "03:45 PM",
    img: "https://example.com/images/news_3.jpg",
  },
  {
    id: 4,
    title: "IIT Roorkee Hosts International Tech Conference 2024",
    date: "2024-12-18",
    time: "05:00 PM",
    img: "https://example.com/images/news_4.jpg",
  },
  {
    id: 5,
    title: "Top Companies Hiring B.Tech Graduates in 2025",
    date: "2024-12-15",
    time: "02:00 PM",
    img: "https://example.com/images/news_5.jpg",
  },
];
const latestNews = [
  {
    id: 1,
    title: "AICTE Updates B.Tech Curriculum for 2024",
    date: "2024-12-27",
    time: "10:30 AM",
    img: "https://example.com/images/news_1.jpg",
  },
  {
    id: 2,
    title: "IIT Bombay Opens Registration for TechFest 2024",
    date: "2024-12-25",
    time: "08:00 AM",
    img: "https://example.com/images/news_2.jpg",
  },
  {
    id: 3,
    title: "NIRF Rankings 2024: Top B.Tech Colleges Announced",
    date: "2024-12-20",
    time: "03:45 PM",
    img: "https://example.com/images/news_3.jpg",
  },
  {
    id: 4,
    title: "IIT Roorkee Hosts International Tech Conference 2024",
    date: "2024-12-18",
    time: "05:00 PM",
    img: "https://example.com/images/news_4.jpg",
  },
  {
    id: 5,
    title: "Top Companies Hiring B.Tech Graduates in 2025",
    date: "2024-12-15",
    time: "02:00 PM",
    img: "https://example.com/images/news_5.jpg",
  },
];

const list = [
  "New Education Policy 2025 Announced",
  "Government Introduces New Scholarship Programs",
  "AI to Revolutionize University Examinations",
  "Engineering Admissions 2025: Important Dates Released",
  "Top Universities in India Announce New Research Grants",
  "IITs to Increase Student Intake from 2025",
  "NEET 2025 Exam Pattern Updated",
  "AICTE Introduces Mandatory Internship Program for B.Tech Students",
  "IIMs Announce New MBA Specializations",
  "National Testing Agency Releases Exam Calendar for 2025",
  "Top 10 Colleges for Computer Science in 2025",
  "Government Plans to Reduce Tuition Fees for Public Universities",
  "New Guidelines for Online Degree Programs Released",
  "Tech Giants Partner with Universities for AI Research",
  "International Students Enrollment in India Sees Record Growth",
];

const commentsAndReply = [
  {
    id: 1,
    userId: 101,
    user: "Amit Sharma",
    img: "https://example.com/images/amit.jpg",
    text: "This is a very informative article. Thanks for sharing!",
    date: "2024-08-15",
    replies: [
      {
        id: 2,
        userId: 102,
        user: "Priya Verma",
        img: "https://example.com/images/priya.jpg",
        text: "I agree! The details on scholarships were really helpful.",
        date: "2024-10-05",
        replies: [
          {
            id: 3,
            userId: 103,
            user: "Rahul Mehta",
            img: "https://example.com/images/rahul.jpg",
            text: "Yes, but I think more details on eligibility criteria would be useful.",
            date: "2024-11-22",
            replies: [],
          },
        ],
      },
    ],
  },
  {
    id: 4,
    userId: 104,
    user: "Suresh Kumar",
    img: "https://example.com/images/suresh.jpg",
    text: "Does anyone know when the next application cycle starts?",
    date: "2024-07-30",
    replies: [
      {
        id: 5,
        userId: 105,
        user: "Neha Gupta",
        img: "https://example.com/images/neha.jpg",
        text: "I think it starts in March, but it's best to check the official website.",
        date: "2024-09-14",
        replies: [
          {
            id: 6,
            userId: 106,
            user: "Vikram Singh",
            img: "https://example.com/images/vikram.jpg",
            text: "Yes, last year it started around mid-March. Hopefully, the dates remain the same.",
            date: "2024-12-01",
            replies: [],
          },
        ],
      },
    ],
  },
  {
    id: 7,
    userId: 107,
    user: "Rohan Das",
    img: "https://example.com/images/rohan.jpg",
    text: "Does this scholarship cover hostel fees as well?",
    date: "2024-08-25",
    replies: [
      {
        id: 8,
        userId: 108,
        user: "Ananya Roy",
        img: "https://example.com/images/ananya.jpg",
        text: "Yes, some scholarships do cover hostel fees, but it depends on the scheme.",
        date: "2024-09-10",
        replies: [
          {
            id: 9,
            userId: 109,
            user: "Kunal Sen",
            img: "https://example.com/images/kunal.jpg",
            text: "You should check the official scholarship document for the exact details.",
            date: "2024-11-18",
            replies: [],
          },
        ],
      },
    ],
  },
  {
    id: 10,
    userId: 110,
    user: "Meera Nair",
    img: "https://example.com/images/meera.jpg",
    text: "Great initiative! Scholarships can really help students focus on their studies.",
    date: "2024-09-20",
    replies: [],
  },
];

const newsUpdatesTabs = [
  "All News",
  "Medical News",
  "Engineering News",
  "Business News",
  "Technology News",
  "Politics News",
  "Sports News",
  "International News",
  "Visual Stories",
];

const collegeCounselingNews = [
  { id: 1, title: "NEET 2025 Counseling Schedule Announced" },
  { id: 2, title: "JEE Advanced 2025 Seat Allotment Begins" },
  { id: 3, title: "Top Colleges for MBA Admissions 2025" },
  { id: 4, title: "New Scholarship Programs for Engineering Students" },
  { id: 5, title: "NIRF 2025 Rankings: Best Universities in India" },
  { id: 6, title: "Government Increases Quota for Medical Admissions" },
  { id: 7, title: "CUET 2025 Exam Dates Released" },
  { id: 8, title: "AICTE Approves New Engineering Courses for 2025" },
  { id: 9, title: "IITs and NITs Introduce New Dual Degree Programs" },
  { id: 10, title: "Education Loans: New Policies for Indian Students" },
  { id: 11, title: "Delhi University UG Admission Process Begins" },
  { id: 12, title: "Law Entrance Exam CLAT 2025 Registration Opens" },
  { id: 13, title: "Best Colleges for Data Science and AI in 2025" },
  { id: 14, title: "UGC Updates Guidelines for Distance Learning" },
  { id: 15, title: "How to Choose the Right College for Your Career" },
  { id: 16, title: "Study Abroad: Top Destinations for Indian Students" },
  { id: 17, title: "Internship and Placement Trends for 2025 Graduates" },
];

const page = () => {
  function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }
  return (
    <>
 
      {/* <VisualStories/> */}
      <div className="flex bg-white mb-3 justify-center">
        <div className="md:max-w-[700px] w-full px-2 md:px-0 pb-1  mx-auto">
          <DetailsTabs isZero object={newsUpdatesTabs} />
        </div>
      </div>
      <div className="flex both-side-padding !container mx-auto items-center pl-2">
        <p className="text-sm text-[var(--active-color)] whitespace-nowrap font-semibold pr-2">
          Today News
        </p>
        <Marquee
          // data-aos="fade-up"
          pauseOnHover
          className={`md:[--duration:83s] [--duration:103s]  bg-white gap-5`}
        >
          {collegeCounselingNews.map((news, index) => (
            <Link
              key={index}
              href={`news?category=${news.id + "-" + formatString(news.title)}`}
              className="text-[var(--active-color)] text-xs  hover:font-semibold"
            >
              {news.title}
            </Link>
          ))}
        </Marquee>
      </div>
      <div className=" both-side-padding overflow-visible !container mx-auto gap-5 flex flex-col md:flex-row mt-3 ">
        <div className=" md:flex-1 pb-6   rounded-lg ">
          <div className="bg-white pb-3 rounded-md">
            <img
              loading="lazy"
              className="w-full h-[350px] object-cover rounded-md "
              src="https://images.pexels.com/photos/935979/pexels-photo-935979.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="details_img"
            />
            <div className="  text-[var(--muted-color)] flex flex-wrap w-full md:flex-nowrap justify-between items-center text-sm mt-1 md:mt-2 px-2">
              <div className="flex w-full mb-3 md:mb-0 gap-3 justify-between md:justify-normal items-center">
                <p>
                  By-{" "}
                  <Link
                    href={`/news?author=${"Shivam Kumar"}`}
                    className=" hover:underline font-semibold  text-[var(--active-color)]"
                  >
                    Shivam Kumar
                  </Link>
                </p>
                <p>{formatDate("2024-12-27")}</p>
              </div>
             <div>
             <SocialShare text="Read this News    " isGoogle isPrint />
             </div>
            </div>
          </div>

          <div className="my-3 bg-white py-3 px-2 rounded-md">
            <h2 className="text-lg font-semibold">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quos
              unde doloribus, architecto necessitatibus illum debitis?
            </h2>
            <p className="text-sm text-[var(--muted-color)] mt-2">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia
              ratione fugiat ducimus, itaque natus eaque in error esse ad,
              eligendi numquam similique quod culpa ipsam officiis repudiandae
              unde ipsum incidunt, repellat recusandae at! Accusamus, earum
              nisi! Dolorem, assumenda consectetur minus sint ab eaque autem
              nobis sed, laboriosam, similique eveniet quisquam.
            </p>
            <p className="text-sm text-[var(--muted-color)] mt-2">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia
              ratione fugiat ducimus, itaque natus eaque in error esse ad,
              eligendi numquam similique quod culpa ipsam officiis repudiandae
              unde ipsum incidunt, repellat recusandae at! Accusamus, earum
              nisi! Dolorem, assumenda consectetur minus sint ab eaque autem
              nobis sed, laboriosam, similique eveniet quisquam. Lorem, ipsum
              dolor sit amet consectetur adipisicing elit. Amet sit voluptate
              nisi. Earum amet ea id, dolores incidunt voluptas esse fuga vero
              officia ut! At harum quas expedita est ipsam quod, consequuntur
              quaerat commodi natus sequi itaque cupiditate sunt esse, debitis
              consequatur optio sit error provident accusamus eaque. Sequi
              tempora iure temporibus asperiores eveniet amet saepe illo
              consequatur reiciendis placeat!
            </p>
          </div>
          <div className=" text-center rounded-md mb-3 py-5 bg-white">
            <p className="text-[var(--muted-color)]">
              Join us and get exclusive education updates!{" "}
              <Link
                href={"#newsLetter"}
                className=" text-[var(--active-color)] hover:underline font-semibold"
              >
                Subscribe Now !
              </Link>
            </p>
          </div>
          <div className="bg-white py-3 px-2 rounded-md">
            <h2 className="text-lg font-semibold">
              Lorem ipsum dolor sit amet.
            </h2>
            <ul className=" list-disc pl-6 mt-2 space-y-1 text-sm text-[var(--muted-color)]">
              {list.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className=" md:w-[35%] lg:w-[28%] md:h-full md:max-h-[calc(100vh-125px)] md:overflow-hidden md:overflow-y-auto md:sticky md:top-[100px] md:z-10">
          <div className=" py-1 pb-3 rounded-lg bg-[var(--college-card-bg-color)]">
            <h3 className="text-lg px-3 font-semibold capitalize ">
              Latest News
            </h3>
            <hr />
            <CollegeDetailsNews object={latestNews} />
          </div>
          <div className=" py-1 pb-3 mt-3 rounded-lg bg-[var(--college-card-bg-color)]">
            <h3 className="text-lg px-3 font-semibold capitalize ">
              Trending News
            </h3>
            <hr />
            <CollegeDetailsNews object={trendingNews} />
          </div>
        </div>
      </div>
      <div className="bg-white py-5 my-5">
        <div className="both-side-padding text-center !container mx-auto">
          <h2 className="text-xl mb-3 font-semibold">
            Was this article helpful ?
          </h2>
          <p className="text-sm text-[var(--muted-color)]">
            Your feedback helps us improve and provide better updates for you,
            ensuring that we deliver accurate, relevant, and timely information.
            Let us know how we can enhance your experience and make our content
            even more useful for you.
          </p>
          <div className="flex gap-3 justify-center mt-3 items-center">
            <span className=" active:scale-95 transition-all duration-200 ease-in-out aspect-square border border-[var(--active-color)] cursor-pointer hover:bg-[var(--active-color)] hover:text-white text-[var(--active-color)] rounded-full">
              <SlLike className="text-lg m-3 " />
            </span>
            <span className="active:scale-95 transition-all duration-200 ease-in-out aspect-square border border-[var(--active-color)] cursor-pointer hover:bg-[var(--active-color)] hover:text-white text-[var(--active-color)] rounded-full">
              <SlDislike className="text-lg m-3 " />
            </span>
          </div>
        </div>
      </div>

      <div className="both-side-padding  my-5 !container mx-auto">
        <div className="flex my-5 flex-col md:flex-row gap-8 justify-between">
          <div className="w-full order-2 bg-white md:order-none border px-2 py-4 md:px-4 rounded-lg h-full">
            <TrendingCourses />
          </div>
          <div className="w-full order-1 bg-white border px-2 py-4 md:px-4 rounded-lg h-full">
            <TrendingExams />
          </div>
        </div>
        <div className="my-5">
          <CommentForm />
        </div>
        <div className="bg-white rounded-md">
          <h2 className="text-lg font-semibold px-2 py-2">
            Comments{" "}
            <span className="text-[var(--active-color)]">
              {commentsAndReply.length}
            </span>
          </h2>
          <hr />
          <CommentAndReply object={commentsAndReply} />
        </div>
      </div>
    </>
  );
};

export default page;
