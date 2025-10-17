import dynamic from 'next/dynamic';

// Dynamically import components
const AskQuestionSection = dynamic(() => import("@/components/MajorComponents/AskQuestionSection"));
const CollegeCardSlide = dynamic(() => import("@/components/MajorComponents/CollegeCardSlide"));
const MajorAccordion = dynamic(() => import("@/components/MajorComponents/MajorAccordion"));
const News = dynamic(() => import("@/components/MajorComponents/News"));
const ReviewForm = dynamic(() => import("@/components/MajorComponents/ReviewForm"));
const TrendingCourses = dynamic(() => import("@/components/TrendingCourses"));
const TrendingExams = dynamic(() => import("@/components/TrendingExams"));

// Regular imports for icons and constants
import { IoIosArrowForward } from "react-icons/io";
import dummyColleges from "../constant";

export async function generateMetadata() {
  const frontend_url =
    process.env.NEXT_PUBLIC_FRONTEND_URL || "https://admissionwala.com";
  const default_img = `${frontend_url}/meta_img/default.webp`;
  const url = `${frontend_url}/write-review`;

  const title = "Write a Review | Share Your Experience | AdmissionWala";
  const description =
    "Share your experience by writing a review for a college, university, or course. Help others by providing feedback on admissions, campus life, fees, and more.";

  // JSON-LD: ReviewSubmission schema (using Review schema)
  const jsonLdWriteReview = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    url,
    description,
    mainEntity: {
      "@type": "ReviewAction",
      name: "Write a Review",
      target: {
        "@type": "WebSite",
        url,
      },
      actionStatus: "http://schema.org/ActiveActionStatus",
      potentialAction: {
        "@type": "WriteAction",
        target: {
          "@type": "WebPage",
          url,
        },
      },
    },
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
        name: "Write a Review",
        item: url,
      },
    ],
  };

  return {
    title,
    description,
    keywords: [
      "write a review",
      "college reviews",
      "university review",
      "submit college review",
      "write review for university",
      "student feedback",
      "share college experience",
      "admissions review",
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
          alt: "Write a Review - AdmissionWala",
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card:  default_img,
      title,
      description,
      images: [default_img],
      site: "@admissionwala",
    },
    other: {
      "ld-json-write-review": JSON.stringify(jsonLdWriteReview),
      "ld-json-breadcrumb": JSON.stringify(jsonLdBreadcrumb),
    },
  };
}

const keyPoints = [
  "Help Future Students",
  "Honest Reviews Matter",
  "Academic Insights",
  "Campus Life",
  "Infrastructure & Facilities",
  "Placements & Internships",
  "Cost & Affordability",
  "Admission Process",
  "Safety & Environment",
  "Make an Impact",
];
const mainRejectionReasons = [
  "Contains false or misleading information",
  "Includes offensive or inappropriate language",
  "Violates privacy by sharing personal details",
  "Is a promotional or spam review",
];
const collegeNews = [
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
    category: "college",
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
  {
    id: 21,
    title: "VIT Vellore Conducts Hackathon 2024",
    date: "2023-05-25",
    imgUrl: "https://example.com/images/news_21.jpg",
    description:
      "An intense 24-hour coding challenge for students to solve real-world problems.",
    category: "technology",
  },
  {
    id: 22,
    title: "NIT Trichy Launches Green Campus Initiative",
    date: "2023-04-18",
    imgUrl: "https://example.com/images/news_22.jpg",
    description:
      "A project focusing on sustainability and eco-friendly campus practices.",
    category: "environment",
  },
  {
    id: 23,
    title: "JMI Conducts Career Guidance Workshop",
    date: "2023-03-12",
    imgUrl: "https://example.com/images/news_23.jpg",
    description: "Aimed at helping students make informed career choices.",
    category: "guidance",
  },
  {
    id: 24,
    title: "Shiv Nadar University Wins International Research Grant",
    date: "2023-02-05",
    imgUrl: "https://example.com/images/news_24.jpg",
    description: "The grant supports innovative research in renewable energy.",
    category: "research",
  },
  {
    id: 25,
    title: "Presidency University Introduces Online MBA Program",
    date: "2023-01-10",
    imgUrl: "https://example.com/images/news_25.jpg",
    description:
      "A flexible program for working professionals seeking advanced education.",
    category: "education",
  },
  {
    id: 26,
    title: "Sastra University Hosts Robotics Championship",
    date: "2022-12-15",
    imgUrl: "https://example.com/images/news_26.jpg",
    description:
      "Students compete to build innovative robots and solve complex tasks.",
    category: "technology",
  },
  {
    id: 27,
    title: "Panjab University Collaborates with International Universities",
    date: "2022-11-22",
    imgUrl: "https://example.com/images/news_27.jpg",
    description:
      "New partnerships to facilitate student exchange and collaborative research.",
    category: "collaboration",
  },
  {
    id: 28,
    title: "IGNOU Expands Distance Learning Programs",
    date: "2022-10-05",
    imgUrl: "https://example.com/images/news_28.jpg",
    description:
      "New courses added to cater to a broader audience of learners.",
    category: "education",
  },
  {
    id: 29,
    title: "University of Hyderabad Develops COVID-19 Vaccine",
    date: "2022-09-15",
    imgUrl: "https://example.com/images/news_29.jpg",
    description: "A breakthrough contribution to public health research.",
    category: "research",
  },
  {
    id: 30,
    title: "KIIT Bhubaneswar Hosts National Sports Meet",
    date: "2022-08-20",
    imgUrl: "https://example.com/images/news_30.jpg",
    description:
      "An exciting display of athletic prowess with students from across the country.",
    category: "sports",
  },
];

const faqData = [
  {
    title: "What is the purpose of this review page?",
    description:
      "The primary goal of this review page is to create a platform where current and past students can share their experiences with prospective students. Whether your time at college was positive or negative, we believe in the power of honest and constructive feedback. By sharing your story, you can help future students make informed decisions about the colleges they are considering.",
  },
  {
    title: "How do I submit a review?",
    description:
      "To submit a review, you need to complete a simple form with your basic information such as your college, course, degree, and the year you passed out. We ask for some personal details to authenticate your review and ensure it's from a real person with firsthand experience. Once you fill out the form, click on the 'Submit' button, and your review will be sent to us for moderation before it's published on the site.",
  },
  {
    title: "Can I edit or delete my review after submission?",
    description:
      "At this moment, we do not offer the option to edit or delete your review once it's been submitted. However, if you notice any errors or if there is any content you'd like to update, please reach out to our support team, and we will assist you in making necessary changes. We value the accuracy and authenticity of all reviews, so feel free to let us know if there is something you'd like to modify.",
  },
  {
    title: "Is my review anonymous?",
    description:
      "Your review will not be fully anonymous, as it requires some personal details for verification and to ensure it's coming from someone with real experience. However, your personal contact information, such as email or phone number, will not be displayed publicly. Only your college, course, degree, and review details will be visible to others. This helps maintain trust and authenticity while protecting your privacy.",
  },
  {
    title: "Who can submit a review?",
    description:
      "Anyone who has attended a college or university, whether they are a current student or an alumnus, can submit a review. We encourage reviews from students in all programs and at all levels to provide a broad range of perspectives. Your input is valuable, whether your experience was positive or negative, as long as it is honest and constructive.",
  },
  {
    title: "How are reviews moderated?",
    description:
      "All reviews submitted to the platform are carefully reviewed by our moderation team before being published. Our team checks for offensive language, inappropriate content, or any other issues that violate our community guidelines. This process helps maintain the quality and relevance of the reviews shared on the site. If your review does not meet the required guidelines, we will notify you and provide guidance on how to make it suitable for publication.",
  },
  {
    title: "Can I leave a review for any college?",
    description:
      "Yes! You are welcome to leave a review for any college or university you've attended. We encourage you to be specific about your course, program, and degree as that information can be incredibly helpful to other prospective students. The more detailed and thoughtful your review is, the more valuable it will be for others who are considering the same institution. Your experience could greatly influence someone's decision about where to study.",
  },
  {
    title: "How long will it take for my review to be published?",
    description:
      "After submitting your review, it will undergo a moderation process. Typically, it takes 1-2 business days for our team to review and approve it. During this time, we ensure that the content adheres to our community guidelines. Once approved, your review will be live on the website for other prospective students to read.",
  },
  {
    title: "Can I leave a review for multiple colleges?",
    description:
      "Yes, you can leave reviews for multiple colleges that you have attended. We recommend writing separate reviews for each college to ensure that your feedback is specific to your experience at each institution. This way, prospective students can get a more detailed view of what each college offers.",
  },
  {
    title: "What if I had a bad experience at a college?",
    description:
      "We encourage honest and constructive feedback, whether your experience was good or bad. If you had a negative experience at a college, share your thoughts in a way that is respectful and helpful to others. Your feedback might help the college improve, and it could also help prospective students make an informed decision about whether it's the right fit for them.",
  },
];

const page = () => {
  return (
    <>
      <div className="both-side-padding py-5 md:py-0 !container mx-auto">
        <div className="flex gap-10 justify-between items-center">
          <img
            loading="lazy"
            data-aos="fade-right"
            className="h-[421px] hidden md:block object-cover"
            src="/review/hero.png"
            alt="review-hero"
          />
          <div data-aos="fade-left">
            <p className=" uppercase font-semibold tracking-[2px] text-[var(--muted-color)]">
              provide your faith review
            </p>
            <h1 className="text-xl font-semibold">
              Guide Your Younger Generation With Your Faithful Review
            </h1>
            <p className="text-sm text-[var(--muted-color)] mt-3">
              Share your college experience with Admission Wala to help future
              students make informed decisions. Whether your experience was good
              or bad, your honest and genuine review can guide others in
              choosing the right college for their needs.
            </p>
            <ul className=" grid grid-cols-2 text-sm text-[var(--muted-color)] mt-5">
              {keyPoints.map((point, index) => (
                <li
                  data-aos="fade-up"
                  data-aos-delay="100"
                  key={index}
                  className="flex gap-2 hover:underline hover:text-[var(--active-color)] hover:font-semibold cursor-pointer items-center mb-2"
                >
                  <span className="size-5 flex justify-center items-center rounded-full bg-[var(--light-color)]">
                    <IoIosArrowForward className="text-[var(--active-color)]" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className=" p-5 my-5 rounded-md flex justify-between items-center gap-10 bg-[var(--college-card-bg-color)]">
          <div data-aos="fade-right">
            <h2 className="text-xl font-semibold">Terms & Condition</h2>
            <h3 className=" text-sm font-semibold px-1">
              We will reject your review if ?
            </h3>
            <ul className=" mt-3 pl-3">
              {mainRejectionReasons.map((point, index) => (
                <li
                  data-aos="fade-up"
                  data-aos-delay="100"
                  key={index}
                  className="flex gap-2 hover:underline hover:text-[var(--active-color)] hover:font-semibold cursor-pointer items-center mb-1"
                >
                  <span className="size-4 p-[2px] flex justify-center items-center rounded-full bg-[var(--light-color)]">
                    <IoIosArrowForward className="text-[var(--active-color)]" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <img
            loading="lazy"
            data-aos="fade-left"
            className="hidden md:block"
            src="/review/term.png"
            alt="review-term"
          />
        </div>
      </div>
      <div className="bg-[var(--college-card-bg-color)] py-5 my-5">
        <div className="both-side-padding !container mx-auto">
          <h2 data-aos="fade-right" className="text-2xl font-semibold">
            Review From
          </h2>
          <ReviewForm />
        </div>
      </div>
      <AskQuestionSection />
      <div className=" my-5 both-side-padding !container mx-auto">
        <h2
          data-aos="fade-right"
          className="text-lg mb-5 font-raleway font-bold"
        >
          <span className="">Recent</span> Related News
        </h2>
        <News object={collegeNews} />
        <div className="flex flex-col md:flex-row gap-8 my-5 justify-between">
          <div
            data-aos="fade-right"
            className="w-full order-2 bg-white md:order-none  px-2 py-4 md:px-4 rounded-lg h-full"
          >
            <TrendingCourses />
          </div>
          <div
            data-aos="fade-left"
            className="w-full order-1 bg-white  px-2 py-4 md:px-4 rounded-lg h-full"
          >
            <TrendingExams />
          </div>
        </div>
        <h2
          data-aos="fade-right"
          className="text-lg md:text-xl mt-5 font-raleway font-bold capitalize "
        >
          <span className=" ">Recommended</span> Colleges
        </h2>
        <CollegeCardSlide object={dummyColleges} />
        <div className="my-5">
          <h2 data-aos="fade-right" className="text-lg font-semibold mb-3">
            FAQ&apos;s !
          </h2>
          <MajorAccordion object={faqData} />
        </div>
      </div>
    </>
  );
};

export default page;
