import News from "@/components/MajorComponents/News";
import NewsUpdatesSlide from "@/components/MajorComponents/NewsUpdatesSlide";
import NewsCard from "@/components/NewsCard";
import TrendingCourses from "@/components/TrendingCourses";
import TrendingExams from "@/components/TrendingExams";
import Link from "next/link";

import CollegeCardSlide from "@/components/MajorComponents/CollegeCardSlide";
import dummyColleges from "../constant";
import DetailsTabs from "@/components/MajorComponents/DetailsTabs";
import Marquee from "@/components/ui/marquee";
import VisualStories from "@/components/MajorComponents/VisualStories";
import { formatString } from "../helperFuncions";
import NewsListingSEO from "@/components/seo/NewsListingSEO";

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

const faqData = [
  {
    title: "Types of News Featured",
    description:
      "This page covers a wide array of news stories from the academic and education sectors. We feature updates on university events, research breakthroughs, student achievements, rankings, new educational programs, and changes in higher education policy. Whether you're looking for information about college festivals, national science fairs, or the latest advancements in educational technology, our news section has it all. We also cover news related to faculty achievements, scholarships, campus infrastructure developments, and much more.",
  },
  {
    title: "News Update Frequency",
    description:
      "Our team is dedicated to bringing you the latest and most relevant news from the academic world. News is updated frequently to ensure you're always informed about the most current developments. This may include breaking news, upcoming events, and key announcements from universities and educational institutions. On average, expect new articles and updates weekly, with special features on major events or announcements happening across campuses and educational communities.",
  },
  {
    title: "Submit a News Tip",
    description:
      "We actively encourage our readers to contribute to our news section by submitting tips about upcoming events, important research, or notable achievements from the academic world. If you have a story that you believe should be featured, we welcome you to submit it through our 'Submit News' form. Our editorial team will carefully review the tip and assess its relevance and accuracy before publication. By submitting news, you help us keep the education community well-informed.",
  },
  {
    title: "Access Past News Stories",
    description:
      "If you're interested in reading past news stories, we make it easy for you to navigate through our archives. You can access historical news through our search bar, which allows you to filter articles by keywords, dates, or categories. Additionally, we organize our archive in sections, including 'Top Stories,' 'Archived Articles,' and 'Categories,' so that you can easily find the information you're looking for. This helps you keep track of trends and see how the educational landscape has evolved over time.",
  },
  {
    title: "News Verification",
    description:
      "We place a strong emphasis on ensuring that all the news stories featured on our platform are accurate, credible, and thoroughly verified. Our editorial team fact-checks each article before publication to ensure the information is reliable and truthful. We understand how important it is for our readers to trust the news they read, and we are committed to upholding the highest standards of journalistic integrity. Should you spot any inaccuracies in our reporting, we encourage you to let us know so we can promptly address them.",
  },
  {
    title: "Sharing News Articles",
    description:
      "We believe that good news should be shared with others. That's why every article we publish includes options to share directly on your social media platforms, such as Facebook, Twitter, LinkedIn, and more. Whether you're sharing important academic announcements with peers or spreading the word about a cultural event at your university, our social sharing features make it easy for you to get the news out. We encourage you to engage with our content and share articles you find valuable or interesting.",
  },
  {
    title: "News Categories",
    description:
      "Our news section is divided into various categories to help you easily find content that interests you. These categories include College Events, Research & Innovation, Admissions, Scholarships, Faculty Achievements, Campus Infrastructure, Rankings, and much more. Whether you're interested in the latest advancements in academic research, exploring new programs at top universities, or staying updated on the most recent rankings, our categorization ensures you can easily navigate through the vast amount of information available.",
  },
  {
    title: "Receive News Updates",
    description:
      "To ensure you never miss an important update, you can subscribe to our newsletter, which will deliver the latest news directly to your inbox. By subscribing, you’ll receive personalized updates based on your interests, from academic events to the latest research breakthroughs. Additionally, you can follow us on our social media platforms to stay up to date with instant notifications on news stories, event reminders, and more. Joining our community of readers will keep you well-connected to the dynamic world of education.",
  },
  {
    title: "Leave Comments",
    description:
      "We encourage an interactive community and value feedback from our readers. You can leave comments on any of our news articles to share your thoughts, ask questions, or discuss topics with fellow readers. Our comment section is a place for respectful and constructive discussion, and we welcome diverse perspectives. However, to maintain a positive and respectful environment, all comments will be moderated to ensure they meet our community guidelines. Your opinions matter to us, and we're excited to hear from you!",
  },
  {
    title: "Contact the Editorial Team",
    description:
      "If you have any inquiries, suggestions, or concerns about the news stories we publish, you can easily contact our editorial team. Whether you need clarification on an article, want to report an error, or have feedback on the content, our team is here to assist you. You can reach us through the 'Contact Us' section on our website, where we provide all the necessary details, including an email address and a form for direct communication. We value your input and strive to maintain an open line of communication with our readers.",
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

const page = () => {
  // const marqueTime = collegeCounselingNews.length * 5 + "s";

  return (
    <>
    <NewsListingSEO/>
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
              href={`news_updates?category=${news.id + "-" + formatString(news.title)}`}
              className="text-[var(--active-color)] text-xs  hover:font-semibold"
            >
              {news.title}
            </Link>
          ))}
        </Marquee>
      </div>

      {<div className=" both-side-padding !container mx-auto">
        <NewsUpdatesSlide object={newsCards} />
        <div id="visualStory"></div>
        <VisualStories />
        <div className="grid  md:grid-cols-3 lg:grid-cols-4  gap-5 my-5">
          {latestNews.map((news, index) => (
            <NewsCard key={index} object={news} />
          ))}
        </div>
        
      </div>}
      
      <div className=" text-center py-5 bg-[var(--college-card-bg-color)]">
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
        <h2 className="text-lg font-semibold mb-3">Trending News</h2>
        <News object={trendingNews} />
        <div className="mt-5">
          <h2 className="text-lg font-semibold mb-3">Recommended College</h2>
          <CollegeCardSlide object={dummyColleges} />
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
