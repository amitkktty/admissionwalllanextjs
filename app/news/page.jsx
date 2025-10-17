import dynamic from "next/dynamic";

// Dynamically import components
const News = dynamic(() => import("@/components/MajorComponents/News"));
const NewsUpdatesSlide = dynamic(() =>
  import("@/components/MajorComponents/NewsUpdatesSlide")
);
const NewsCard = dynamic(() => import("@/components/NewsCard"));
const TrendingCourses = dynamic(() => import("@/components/TrendingCourses"));
const TrendingExams = dynamic(() => import("@/components/TrendingExams"));
const CollegeCardSlide = dynamic(() =>
  import("@/components/MajorComponents/CollegeCardSlide")
);
const DetailsTabs = dynamic(() =>
  import("@/components/MajorComponents/DetailsTabs")
);
const VisualStories = dynamic(() =>
  import("@/components/MajorComponents/VisualStories")
);
const Marquee = dynamic(() => import("@/components/ui/marquee"));

// Regular imports for other modules
import Link from "next/link";
import dummyColleges from "../constant";
import { formatString, getRequest } from "../helperFuncions";
import NewsListingCardDemo from "@/components/test/NewsListingCardDemo";
import ShortFilter from "@/components/MajorComponents/ShortFilter";
import MajorFilter from "@/components/MajorComponents/MajorFilter";
import CollegeCardsFilled from "@/components/CombinedDetails/CollegeCardsFilled";
import PopularCollegesFilled from "@/components/CombinedDetails/PopularCollegesFilled";
import SetFilterPageName from "@/components/Common/SetFilterPageName";
import NewsCardFilled from "@/components/CombinedDetails/NewsCardFilled";

export async function generateMetadata() {
  const frontend_url =
    process.env.NEXT_PUBLIC_FRONTEND_URL || "https://admissionwala.com";
  const default_img = `${frontend_url}/meta_img/default.webp`;
  const url = `${frontend_url}/news`;

  const title = "Latest News & Updates on College Admissions | AdmissionWala";
  const description =
    "Stay updated with the latest news on college admissions, entrance exams, education policies, and more. Get real-time updates on upcoming events and important announcements.";

  // JSON-LD: News & Updates (using NewsArticle schema)
  const jsonLdNewsUpdates = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    url,
    description,
  };

  // JSON-LD: Breadcrumb
  const jsonLdBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: frontend_url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "News & Updates",
        item: url,
      },
    ],
  };

  return {
    title,
    description,
    keywords: [
      "college admission updates",
      "latest news education",
      "exam announcements",
      "entrance exam news",
      "education news India",
      "college application news",
      "new education policy updates",
      "IIT admission updates",
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "AdmissionWala",
      images: [
        {
          url: default_img,
          width: 1200,
          height: 630,
          alt: "Latest News & Updates - AdmissionWala",
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: default_img,
      title,
      description,
      images: [default_img],
      site: "@admissionwala",
    },
    other: {
      "ld-json-news": JSON.stringify(jsonLdNewsUpdates),
      "ld-json-breadcrumb": JSON.stringify(jsonLdBreadcrumb),
    },
  };
}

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

const newsCards = [
  {
    id: 1,
    imgUrl:
      "https://images.pexels.com/photos/518543/pexels-photo-518543.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Education",
    title: "New Guidelines Released for University Admissions in 2025",
    date: "2025-02-11",
    time: "10:30 AM",
    postedBy: "Education Desk",
    desc: "The education ministry has announced new guidelines for university admissions, focusing on merit-based selection and enhanced digital application processes for students nationwide.",
  },
  {
    id: 2,
    imgUrl:
      "https://images.pexels.com/photos/518543/pexels-photo-518543.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Medical",
    title: "NEET 2025 Exam Date Announced – Key Changes This Year",
    date: "2025-02-10",
    time: "9:00 AM",
    postedBy: "Medical News",
    desc: "The National Testing Agency has confirmed the NEET 2025 exam date, along with important changes in the exam pattern and syllabus for aspiring medical students.",
  },
  {
    id: 3,
    imgUrl:
      "https://images.pexels.com/photos/518543/pexels-photo-518543.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Engineering",
    title: "IIT Placements 2025: Highest Packages Break Previous Records",
    date: "2025-02-09",
    time: "12:00 PM",
    postedBy: "Tech Updates",
    desc: "The latest placement season at IITs has seen record-breaking offers, with several companies offering packages exceeding ₹1 crore per annum to top students.",
  },
  {
    id: 4,
    imgUrl:
      "https://images.pexels.com/photos/518543/pexels-photo-518543.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Business",
    title: "CAT 2025 Preparation Strategy: Expert Tips for MBA Aspirants",
    date: "2025-02-08",
    time: "4:15 PM",
    postedBy: "MBA Insider",
    desc: "Experts suggest effective strategies for cracking CAT 2025, including time management techniques, mock tests, and key focus areas to improve scores.",
  },
  {
    id: 5,
    imgUrl:
      "https://images.pexels.com/photos/518543/pexels-photo-518543.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Finance",
    title: "Government Announces New Education Loan Schemes for Students",
    date: "2025-02-07",
    time: "6:30 PM",
    postedBy: "Finance Desk",
    desc: "The government has introduced new education loan schemes with lower interest rates and flexible repayment options for students pursuing higher education in India and abroad.",
  },
  {
    id: 6,
    imgUrl:
      "https://images.pexels.com/photos/518543/pexels-photo-518543.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Technology",
    title: "AI in Education: How Machine Learning is Transforming Learning",
    date: "2025-02-06",
    time: "11:45 AM",
    postedBy: "Tech Innovations",
    desc: "Artificial intelligence and machine learning are revolutionizing education by enabling personalized learning experiences and automating administrative tasks for educators.",
  },
  {
    id: 7,
    imgUrl:
      "https://images.pexels.com/photos/518543/pexels-photo-518543.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Scholarships",
    title: "Top 10 Scholarships Available for Indian Students in 2025",
    date: "2025-02-05",
    time: "10:00 AM",
    postedBy: "Scholarship Hub",
    desc: "A list of top scholarships available for Indian students in 2025, covering undergraduate, postgraduate, and doctoral programs in India and abroad.",
  },
  {
    id: 8,
    imgUrl:
      "https://images.pexels.com/photos/518543/pexels-photo-518543.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Campus Life",
    title: "Student Life at Top Universities: A Day in the Life of a Student",
    date: "2025-02-04",
    time: "3:20 PM",
    postedBy: "University Connect",
    desc: "A glimpse into the daily life of students at top universities, including academics, extracurricular activities, and social experiences on campus.",
  },
  {
    id: 9,
    imgUrl:
      "https://images.pexels.com/photos/518543/pexels-photo-518543.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Law",
    title: "CLAT 2025 Registration Opens: Important Dates and Exam Details",
    date: "2025-02-03",
    time: "8:15 AM",
    postedBy: "Legal News",
    desc: "The registration process for CLAT 2025 has begun, with details on exam dates, eligibility criteria, and tips for aspiring law students.",
  },
  {
    id: 10,
    imgUrl:
      "https://images.pexels.com/photos/518543/pexels-photo-518543.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Career",
    title: "Top High-Paying Careers in 2025: Skills You Need to Succeed",
    date: "2025-02-02",
    time: "7:00 PM",
    postedBy: "Career Guide",
    desc: "A look at the most in-demand and high-paying careers in 2025, along with essential skills and qualifications required for success in these fields.",
  },
];

const latestNews = [
  {
    id: 19,
    title: "Amity University Introduces AI and Data Science Program",
    date: "2023-07-10",
    imgUrl: "https://example.com/images/news_19.jpg",
    description:
      "A cutting-edge program designed to meet the growing demand for AI professionals.",
    category: "education",
  },
  {
    id: 20,
    title: "Banaras Hindu University Hosts Yoga Retreat",
    date: "2023-06-15",
    imgUrl: "https://example.com/images/news_20.jpg",
    description:
      "A week-long retreat promoting mental and physical well-being.",
    category: "wellness",
  },
  {
    id: 1,
    title: "College Fest 2024: A Grand Celebration",
    date: "2024-12-13",
    imgUrl: "https://example.com/images/news_1.jpg",
    description:
      "A grand event celebrating culture and education, bringing together students from various disciplines to showcase their talents.",
    category: "college",
  },
  {
    id: 2,
    title: "IIT Bombay Hosts Tech Meet 2024",
    date: "2024-11-22",
    imgUrl: "https://example.com/images/news_2.jpg",
    description:
      "A premier technical conference featuring keynote speakers from the industry and innovative student projects.",
    category: "technology",
  },
  {
    id: 3,
    title: "Christ University Celebrates Annual Day",
    date: "2024-10-05",
    imgUrl: "https://example.com/images/news_3.jpg",
    description:
      "An eventful day marking the achievements of students and faculty with cultural programs and awards.",
    category: "college",
  },
  {
    id: 4,
    title: "DU Introduces New Undergraduate Programs",
    date: "2024-09-15",
    imgUrl: "https://example.com/images/news_4.jpg",
    description:
      "University of Delhi announces innovative undergraduate courses to adapt to modern educational needs.",
    category: "education",
  },
  {
    id: 5,
    title: "St. Stephen's Organizes Alumni Reunion",
    date: "2024-08-25",
    imgUrl: "https://example.com/images/news_5.jpg",
    description:
      "A memorable gathering for alumni to reconnect and share their experiences.",
    category: "college",
  },
  {
    id: 6,
    title: "National Law School Tops NIRF Rankings 2024",
    date: "2024-07-18",
    imgUrl: "https://example.com/images/news_6.jpg",
    description:
      "NLSIU retains its position as the leading law school in India according to the NIRF rankings.",
    category: "rankings",
  },
];

const trendingNews = [
  {
    id: 1,
    title: "College Fest 2024: A Grand Celebration",
    date: "2024-12-13",
    imgUrl: "https://example.com/images/news_1.jpg",
    description:
      "A grand event celebrating culture and education, bringing together students from various disciplines to showcase their talents.",
    category: "college",
  },
  {
    id: 2,
    title: "IIT Bombay Hosts Tech Meet 2024",
    date: "2024-11-22",
    imgUrl: "https://example.com/images/news_2.jpg",
    description:
      "A premier technical conference featuring keynote speakers from the industry and innovative student projects.",
    category: "technology",
  },
  {
    id: 3,
    title: "Christ University Celebrates Annual Day",
    date: "2024-10-05",
    imgUrl: "https://example.com/images/news_3.jpg",
    description:
      "An eventful day marking the achievements of students and faculty with cultural programs and awards.",
    category: "college",
  },
  {
    id: 4,
    title: "DU Introduces New Undergraduate Programs",
    date: "2024-09-15",
    imgUrl: "https://example.com/images/news_4.jpg",
    description:
      "University of Delhi announces innovative undergraduate courses to adapt to modern educational needs.",
    category: "education",
  },
  {
    id: 5,
    title: "St. Stephen's Organizes Alumni Reunion",
    date: "2024-08-25",
    imgUrl: "https://example.com/images/news_5.jpg",
    description:
      "A memorable gathering for alumni to reconnect and share their experiences.",
    category: "college",
  },
  {
    id: 6,
    title: "National Law School Tops NIRF Rankings 2024",
    date: "2024-07-18",
    imgUrl: "https://example.com/images/news_6.jpg",
    description:
      "NLSIU retains its position as the leading law school in India according to the NIRF rankings.",
    category: "rankings",
  },
  {
    id: 7,
    title: "Loyola College Launches Research Initiative",
    date: "2024-06-10",
    imgUrl: "https://example.com/images/news_7.jpg",
    description:
      "A groundbreaking research initiative focusing on sustainable development and environmental science.",
    category: "research",
  },
  {
    id: 8,
    title: "ISB Hyderabad Opens Admissions for 2025 Batch",
    date: "2024-05-20",
    imgUrl: "https://example.com/images/news_8.jpg",
    description:
      "Indian School of Business begins the application process for its prestigious management programs.",
    category: "admissions",
  },
  {
    id: 9,
    title: "Anna University Hosts National Science Fair",
    date: "2024-04-15",
    imgUrl: "https://example.com/images/news_9.jpg",
    description:
      "An event showcasing innovative projects from students across the country.",
    category: "science",
  },
  {
    id: 10,
    title: "IIM Ahmedabad Introduces New Leadership Program",
    date: "2024-03-12",
    imgUrl: "https://example.com/images/news_10.jpg",
    description:
      "The program focuses on nurturing future business leaders with a global perspective.",
    category: "education",
  },
  {
    id: 11,
    title: "JNU Organizes International Literature Festival",
    date: "2024-02-28",
    imgUrl: "https://example.com/images/news_11.jpg",
    description:
      "A celebration of literature with renowned authors and literary enthusiasts.",
    category: "college",
  },
  {
    id: 12,
    title: "SRM University Expands Engineering Facilities",
    date: "2024-02-10",
    imgUrl: "https://example.com/images/news_12.jpg",
    description:
      "The addition of new labs and research centers aims to enhance the student learning experience.",
    category: "infrastructure",
  },
  {
    id: 13,
    title: "BITS Pilani Offers Scholarships for Women in STEM",
    date: "2024-01-25",
    imgUrl: "https://example.com/images/news_13.jpg",
    description:
      "A new scholarship program to encourage female students to pursue STEM careers.",
    category: "scholarships",
  },
  {
    id: 14,
    title: "Aligarh Muslim University Hosts Cultural Fest",
    date: "2023-12-10",
    imgUrl: "https://example.com/images/news_14.jpg",
    description: "A vibrant celebration of cultural diversity and heritage.",
    category: "college",
  },
  {
    id: 15,
    title: "IIT Delhi Ranked Best Engineering College in India",
    date: "2023-11-30",
    imgUrl: "https://example.com/images/news_15.jpg",
    description:
      "The latest rankings place IIT Delhi at the top among engineering institutions in India.",
    category: "rankings",
  },
  {
    id: 16,
    title: "Jadavpur University Achieves NAAC A++ Accreditation",
    date: "2023-10-20",
    imgUrl: "https://example.com/images/news_16.jpg",
    description:
      "The university is recognized for its academic excellence and research contributions.",
    category: "recognition",
  },
  {
    id: 17,
    title: "IIM Bangalore Hosts Global Startup Summit",
    date: "2023-09-15",
    imgUrl: "https://example.com/images/news_17.jpg",
    description:
      "A platform for startups to showcase their innovations and connect with investors.",
    category: "entrepreneurship",
  },
  {
    id: 18,
    title: "Osmania University Celebrates Centenary Year",
    date: "2023-08-05",
    imgUrl: "https://example.com/images/news_18.jpg",
    description:
      "A series of events and programs to mark 100 years of excellence in education.",
    category: "college",
  },
  {
    id: 19,
    title: "Amity University Introduces AI and Data Science Program",
    date: "2023-07-10",
    imgUrl: "https://example.com/images/news_19.jpg",
    description:
      "A cutting-edge program designed to meet the growing demand for AI professionals.",
    category: "education",
  },
  {
    id: 20,
    title: "Banaras Hindu University Hosts Yoga Retreat",
    date: "2023-06-15",
    imgUrl: "https://example.com/images/news_20.jpg",
    description:
      "A week-long retreat promoting mental and physical well-being.",
    category: "wellness",
  },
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

const page = async ({ searchParams }) => {
  const newsList = await getRequest("/news/list");
  // const marqueTime = collegeCounselingNews.length * 5 + "s";

  return (
    <>
      {/* <div className="flex bg-white mb-3 justify-center">
        <div className="md:max-w-[700px] w-full px-2 md:px-0 pb-1  mx-auto">
          <DetailsTabs isZero object={newsUpdatesTabs} />
        </div>
      </div> */}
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

      <div className=" both-side-padding !container mx-auto">
        <NewsUpdatesSlide object={newsList?.news || []} />

        {/* <div id="visualStory"></div>
        <VisualStories /> */}
      </div>

      <div
        data-aos="fade-up"
        className="sticky md:hidden top-[62px] z-10 bg-white shadow-md"
      >
        <ShortFilter />
      </div>
      <div className="both-side-padding overflow-visible !container mx-auto">
        <div className="flex md:gap-5">
          <div className=" h-full md:max-h-[calc(100vh-93px)] overflow-hidden  pt-3 sticky top-[93px] z-10 md:w-[30%]  lg:w-[25%]">
            <MajorFilter />
            <SetFilterPageName pageName={"news"} searchParams={searchParams} />
          </div>
          <div className="pt-1 flex-1">
            <NewsCardFilled />
          </div>
        </div>
      </div>

      <div className=" text-center mt-5 py-5 bg-[var(--college-card-bg-color)]">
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
      <div className=" both-side-padding !container mx-auto my-5">
        <div className="">
          <h2
            data-aos="fade-right"
            className="text-lg md:text-xl mt-3 font-raleway font-bold capitalize "
          >
            <span className=" ">Popular Colleges</span>
          </h2>
          <PopularCollegesFilled isAll={true} />
        </div>
        <div className="flex my-5 flex-col md:flex-row gap-8 justify-between">
          <div className="w-full order-2 bg-white md:order-none border px-2 py-4 md:px-4 rounded-lg h-full">
            <TrendingCourses />
          </div>
          <div className="w-full order-1 bg-white border px-2 py-4 md:px-4 rounded-lg h-full">
            <TrendingExams />
          </div>
        </div>
        {/* <h2 className="text-lg font-semibold mb-3">FAQ&apos;s</h2>
        <MajorAccordion object={faqData} /> */}
      </div>
    </>
  );
};

export default page;
