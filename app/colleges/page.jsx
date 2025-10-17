import dynamic from "next/dynamic";

// Dynamically import components
const CollegeCardsFilled = dynamic(() =>
  import("@/components/CombinedDetails/CollegeCardsFilled")
);
const MajorFilter = dynamic(() =>
  import("@/components/MajorComponents/MajorFilter")
);
const News = dynamic(() => import("@/components/MajorComponents/News"));
const ShortFilter = dynamic(() =>
  import("@/components/MajorComponents/ShortFilter")
);

// Regular import for dummyColleges since it's likely a constant
import PopularCollegesFilled from "@/components/CombinedDetails/PopularCollegesFilled";
import SetFilterPageName from "@/components/Common/SetFilterPageName";

export async function generateMetadata() {
  const frontend_url =
    process.env.NEXT_PUBLIC_FRONTEND_URL || "https://admissionwala.com";
  const default_img = `${frontend_url}/meta_img/default.webp`;
  const url = `${frontend_url}/colleges`;

  const title =
    "Top Colleges in India 2025 – Explore Engineering, Medical, & More | AdmissionWala";
  const description =
    "Search and compare top colleges in India for engineering, medical, management & more. Get details on fees, admissions, cutoffs, placements & apply directly via AdmissionWala.";

  // JSON-LD: CollectionPage for Colleges
  const jsonLdCollection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    url: url,
    description: description,
    isPartOf: {
      "@type": "WebSite",
      name: "AdmissionWala",
      url: frontend_url,
    },
    about: [
      {
        "@type": "EducationalOccupationalProgram",
        educationalProgramMode: "Full-time",
        name: "Engineering, Medical, Management, Arts",
      },
    ],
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
        name: "Colleges",
        item: url,
      },
    ],
  };

  return {
    title,
    description,
    keywords: [
      "top colleges in India",
      "best engineering colleges",
      "medical colleges India",
      "college admission 2025",
      "compare colleges",
      "college list AdmissionWala",
      "college fees and placements",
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
          alt: "Top Colleges in India - AdmissionWala",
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
      "ld-json-college-collection": JSON.stringify(jsonLdCollection),
      "ld-json-breadcrumb": JSON.stringify(jsonLdBreadcrumb),
    },
  };
}

const CollegeList = async ({ searchParams }) => {
  const collegeNewsId = 3;
  return (
    <>
      {/* Banner */}
      <div className="h-[200px] md:h-[250px] relative">
        <img
          loading="lazy"
          src="/Banner-img/college-list.png"
          alt="college listing"
          className="w-full h-full object-cover absolute top-0 left-0  "
        />
        <div className="absolute h-full w-full bg-[var(--banner-bg-color)] flex flex-col text-center text-white justify-center items-center">
          <div className=" both-side-padding !container mx-auto   ">
            <h1
              data-aos="fade-up"
              className=" text-[27px] font-raleway font-bold"
            >
              All Colleges Here
            </h1>
            <p
              data-aos="fade-up"
              className="text-sm leading-4 md:mt-3 line-clamp-5 md:line-clamp-none "
            >
              Finding the right college is an important step in shaping your
              future, and Admission Wala makes it easy by providing detailed
              insights into top colleges across India. Whether you’re looking
              for engineering, medical, management, or arts colleges, we offer
              information on rankings, courses, fees, placements, and admission
              criteria. Compare institutions, explore scholarships, check
              eligibility, and evaluate career prospects with up-to-date
              placement records. With advanced filters to refine your search by
              location, fees, and specialization, Admission Wala ensures you
              find the perfect college that matches your goals. Start your
              journey today and take a step toward a brighter future!
            </p>
          </div>
        </div>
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
            <SetFilterPageName
              pageName={"college"}
              searchParams={searchParams}
            />
          </div>
          <div className="pt-1 flex-1">
            <CollegeCardsFilled />
          </div>
        </div>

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
          <span className="">College</span> Related News
        </h2>
        <News newsId={collegeNewsId} />
      </div>
    </>
  );
};

export default CollegeList;
