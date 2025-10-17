import PopularCollegesFilled from "@/components/CombinedDetails/PopularCollegesFilled";
import SetFilterPageName from "@/components/Common/SetFilterPageName";
import AskQuestionSection from "@/components/MajorComponents/AskQuestionSection";
import News from "@/components/MajorComponents/News";
import TrendingExams from "@/components/TrendingExams";
import dynamic from "next/dynamic";

// Dynamically import components
const ExamCardsFilled = dynamic(() =>
  import("@/components/CombinedDetails/ExamCardsFilled")
);
const MajorFilter = dynamic(() =>
  import("@/components/MajorComponents/MajorFilter")
);
const PreviousExamPaperSlider = dynamic(() =>
  import("@/components/MajorComponents/PreviousExamPaperSlider")
);
const ShortFilter = dynamic(() =>
  import("@/components/MajorComponents/ShortFilter")
);
const TrendingCourses = dynamic(() => import("@/components/TrendingCourses"));

export async function generateMetadata() {
  const frontend_url =
    process.env.NEXT_PUBLIC_FRONTEND_URL || "https://admissionwala.com";
  const default_img = `${frontend_url}/meta_img/default.webp`;
  const url = `${frontend_url}/exams`;

  const title = "Explore Upcoming Entrance Exams in India | AdmissionWala";
  const description =
    "Stay updated with the latest entrance exams in India for engineering, medical, law, and management. Get details on exam dates, application procedures, and tips for preparation.";

  // JSON-LD: Exams Listing (using Event schema for exams)
  const jsonLdExams = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    url,
    description,
    mainEntity: {
      "@type": "ItemList",
      name: "Upcoming Exams in India",
      itemListElement: [
        // Sample exams - dynamic data can be added for each exam
        {
          "@type": "ListItem",
          position: 1,
          name: "JEE Main 2025",
          item: `${frontend_url}/exams/jee-main`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "NEET 2025",
          item: `${frontend_url}/exams/neet`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "CAT 2025",
          item: `${frontend_url}/exams/cat`,
        },
      ],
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
        name: "Exams",
        item: url,
      },
    ],
  };

  return {
    title,
    description,
    keywords: [
      "entrance exams India",
      "JEE Main 2025",
      "NEET 2025 exam",
      "CAT exam 2025",
      "exams after 12th",
      "medical entrance exams",
      "engineering entrance exams",
      "law entrance exams",
      "exam dates and details",
      "entrance exam preparation",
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
          alt: "Explore Entrance Exams in India - AdmissionWala",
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
      "ld-json-exams-listing": JSON.stringify(jsonLdExams),
      "ld-json-breadcrumb": JSON.stringify(jsonLdBreadcrumb),
    },
  };
}

const page = ({ searchParams }) => {
  const previousYearQuestionPapers = [
    {
      id: 1,
      name: "JEE Advanced",
      date: "2024-06-15",
      isNew: true,
    },
    {
      id: 2,
      name: "NEET UG",
      date: "2023-12-10",
      isNew: true,
    },
    {
      id: 3,
      name: "CAT",
      date: "2022-11-25",
      isNew: false,
    },
    {
      id: 4,
      name: "JEE Mains",
      date: "2021-05-20",
      isNew: false,
    },
    {
      id: 5,
      name: "GATE",
      date: "2020-09-30",
      isNew: false,
    },
    {
      id: 6,
      name: "UPSC Prelims",
      date: "2019-03-15",
      isNew: false,
    },
    {
      id: 7,
      name: "UPSC Mains",
      date: "2018-08-10",
      isNew: false,
    },
    {
      id: 8,
      name: "SSC CGL Tier 1",
      date: "2017-12-20",
      isNew: false,
    },
    {
      id: 9,
      name: "SSC CGL Tier 2",
      date: "2016-11-18",
      isNew: false,
    },
    {
      id: 10,
      name: "IBPS PO",
      date: "2015-07-25",
      isNew: false,
    },
  ];

  const examNewsId = 4;

  return (
    <>
      <div className="bg-[var(--active-color)] ">
        <div className=" both-side-padding !container mx-auto ">
          <div className="flex flex-col py-5 md:py-0 md:flex-row md:justify-between h-full items-center text-white gap-3">
            <div className="md:w-[80%]">
              <h1 className="md:text-[27px] text-[20px] font-raleway font-bold">
                List of Exams
              </h1>
            </div>
            <div className="hidden md:block">
              <img
                loading="lazy"
                src="/Others/exam.png"
                alt="exam"
                className="h-[150px]"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="sticky md:hidden top-[55px] z-10 bg-white shadow-md">
        <ShortFilter />
      </div>
      <div className="both-side-padding overflow-visible !container mx-auto">
        <div className="flex md:gap-5">
          <div className=" h-full max-h-[calc(100vh-93px)] overflow-hidden pt-3 sticky top-[93px] z-10 md:w-[30%]  lg:w-[25%]">
            <SetFilterPageName pageName={"exam"} searchParams={searchParams} />
            <MajorFilter />
          </div>
          <div className="  flex-1">
            <ExamCardsFilled />
          </div>
        </div>
      </div>

      <AskQuestionSection />
      <div className="both-side-padding !container mx-auto">
        <div className="flex my-5 flex-col md:flex-row gap-8 justify-between">
          <div
            data-aos="fade-right"
            className="w-full order-2 bg-white md:order-none border px-2 py-4 md:px-4 rounded-lg h-full"
          >
            <TrendingCourses />
          </div>
          <div
            data-aos="fade-left"
            className="w-full order-1 bg-white border px-2 py-4 md:px-4 rounded-lg h-full"
          >
            <TrendingExams />
          </div>
        </div>
        <div className="my-5">
          <h2
            data-aos="fade-right"
            data-aos-delay="100"
            className="text-xl mb-3  font-bold"
          >
            <span className="">Previous Year Question Papers</span>
          </h2>
          <PreviousExamPaperSlider object={previousYearQuestionPapers} />
        </div>
      </div>

      <div className=" mt-5 both-side-padding !container mx-auto">
        <h2
          data-aos="fade-right"
          className="text-lg md:text-xl mt-3 font-raleway font-bold capitalize "
        >
          <span className=" ">Popular Colleges</span>
        </h2>
        <PopularCollegesFilled isAll={true} />
      </div>
      <div className=" mt-5 both-side-padding !container mx-auto">
        <h2
          data-aos="fade-right"
          className="text-lg mb-5 font-raleway font-bold"
        >
          <span className="">Exam</span> Related News
        </h2>
        <News newsId={examNewsId} />
      </div>
    </>
  );
};

export default page;
