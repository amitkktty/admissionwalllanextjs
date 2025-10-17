import PopularCollegesFilled from "@/components/CombinedDetails/PopularCollegesFilled";
import SetFilterPageName from "@/components/Common/SetFilterPageName";
import dynamic from "next/dynamic";

// Dynamically import components
const CourseCardsFilled = dynamic(() =>
  import("@/components/CombinedDetails/CourseCardsFilled")
);
const MajorFilter = dynamic(() =>
  import("@/components/MajorComponents/MajorFilter")
);
const News = dynamic(() => import("@/components/MajorComponents/News"));
const ShortFilter = dynamic(() =>
  import("@/components/MajorComponents/ShortFilter")
);
const TrendingCourses = dynamic(() => import("@/components/TrendingCourses"));
const TrendingExams = dynamic(() => import("@/components/TrendingExams"));
const AskQuestionSection = dynamic(() =>
  import("@/components/MajorComponents/AskQuestionSection")
);
export async function generateMetadata() {
  const frontend_url =
    process.env.NEXT_PUBLIC_FRONTEND_URL || "https://admissionwala.com";
  const default_img = `${frontend_url}/meta_img/default.webp`;
  const url = `${frontend_url}/courses`;

  const title = "Explore Courses Offered in India | AdmissionWala";
  const description =
    "Browse a comprehensive list of courses available in India across various fields including engineering, management, medical, and more. Compare fees, duration, and eligibility requirements.";

  // JSON-LD: Course Listing (using EducationalOccupationalCredential)
  const jsonLdCourseListing = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    url,
    description,
    mainEntity: {
      "@type": "ListItem",
      name: "Courses in India",
      itemListElement: [
        // List individual courses here as items if dynamic data is available
        {
          "@type": "ListItem",
          position: 1,
          name: "Engineering Courses",
          item: `${frontend_url}/courses/engineering`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Medical Courses",
          item: `${frontend_url}/courses/medical`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Management Courses",
          item: `${frontend_url}/courses/management`,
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
        name: "Courses",
        item: url,
      },
    ],
  };

  return {
    title,
    description,
    keywords: [
      "course list India",
      "available courses in India",
      "engineering courses",
      "medical courses in India",
      "management courses India",
      "compare courses",
      "admission to courses India",
      "courses after 12th",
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
          alt: "Explore Courses in India - AdmissionWala",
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
      "ld-json-course-listing": JSON.stringify(jsonLdCourseListing),
      "ld-json-breadcrumb": JSON.stringify(jsonLdBreadcrumb),
    },
  };
}

const page = ({ searchParams }) => {
  return (
    <>
      <div className="md:py-8 pb-5 pt-3 bg-[var(--active-color)] ">
        <div className=" both-side-padding !container mx-auto ">
          <div className="flex flex-col md:flex-row md:justify-between h-full items-center text-white gap-3">
            <div className="md:w-[80%]">
              <h1 className="md:text-[27px] text-[20px] font-raleway font-bold">
                List of Course in India
              </h1>
            </div>
            <div>
              <button className=" capitalize whitespace-nowrap bg-[var(--h-bg-color)] text-white py-3 px-5 hover:text-[var(--active-color)] hover:bg-white rounded-lg font-raleway font-semibold text-xs  border-[1px] border-white transition-all duration-200 ease-in ">
                Know your predict
              </button>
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
            <SetFilterPageName
              pageName={"course"}
              searchParams={searchParams}
            />
            <MajorFilter />
          </div>
          <div className=" pt-1 flex-1">
            <CourseCardsFilled />
          </div>
        </div>
      </div>
      <AskQuestionSection />

      <div className=" mt-5 both-side-padding !container mx-auto">
        <div className=" mb-5">
          <h2
            data-aos="fade-right"
            className="text-lg md:text-xl mt-3 font-raleway font-bold capitalize "
          >
            <span className=" ">Popular Colleges</span>
          </h2>
          <PopularCollegesFilled isAll={true} />
        </div>
        <h2 className="text-lg mb-5 font-raleway font-bold">
          <span className="">College</span> Related News
        </h2>
        <News />
      </div>

      <div className="both-side-padding mt-3 mb-5 !container mx-auto">
        <div className="py-4 flex flex-col md:flex-row items-center justify-between my-5 px-2 rounded-lg bg-[var(--college-card-bg-color)]">
          <div>
            <h3 className="text-lg font-semibold">
              JEE Main 2024 Rank Predictor
            </h3>
            <p className="text-sm text-[var(--muted-color)]">
              Predict your JEE Main 2024 Rank based on JEE Main Percentile by
              using JEE Main 2024 Rank Predictor.
            </p>
          </div>
          <button className=" mt-3 whitespace-nowrap bg-[var(--h-bg-color)] text-white py-3 px-5 hover:shadow-lg hover:shadow-[var(--active-color)] rounded-lg font-raleway font-semibold text-xs  border-[1px] border-white transition-all duration-200 ease-in ">
            Predict Now
          </button>
        </div>
        <div className="flex mb-5 flex-col md:flex-row gap-8 justify-between">
          <div className="w-full order-2 md:order-none border px-2 py-4 md:px-4 bg-white rounded-lg h-full">
            <TrendingCourses />
          </div>
          <div className="w-full order-1 border px-2 py-4 md:px-4 rounded-lg bg-white h-full">
            <TrendingExams />
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
