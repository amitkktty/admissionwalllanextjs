import dynamic from 'next/dynamic';

// Dynamically import components
const MajorFilter = dynamic(() => import("@/components/MajorComponents/MajorFilter"));
const PreviousExamPaperSlider = dynamic(() => import("@/components/MajorComponents/PreviousExamPaperSlider"));
const ShortFilter = dynamic(() => import("@/components/MajorComponents/ShortFilter"));
const SmButton = dynamic(() => import("@/components/SmButton"));
const UniversityListingCard = dynamic(() => import("@/components/UniversityListingCard"));

// Regular imports for other modules
import { Search } from "lucide-react";

export async function generateMetadata() {
  const frontend_url =
    process.env.NEXT_PUBLIC_FRONTEND_URL || "https://admissionwala.com";
  const default_img = `${frontend_url}/meta_img/default.webp`;
  const url = `${frontend_url}/universities`;

  const title = "Top Universities in India | AdmissionWala";
  const description =
    "Explore and compare the best universities in India. Get details about courses, admission process, fees, rankings, and much more at AdmissionWala.";

  // JSON-LD: Universities schema (using CollegeOrUniversity schema)
  const jsonLdUniversities = {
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
        name: "Universities",
        item: url,
      },
    ],
  };

  return {
    title,
    description,
    keywords: [
      "top universities in India",
      "best universities",
      "university admissions",
      "university courses",
      "university rankings",
      "engineering universities",
      "medical universities",
      "university comparison",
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
          alt: "Top Universities in India - AdmissionWala",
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
      "ld-json-universities": JSON.stringify(jsonLdUniversities),
      "ld-json-breadcrumb": JSON.stringify(jsonLdBreadcrumb),
    },
  };
}

const page = () => {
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
  const universitiesData = [
    {
      id: 1,
      name: "Evergreen State University",
      location: "Greenville, CA",
      established: 1965,
      collegesCount: 8,
      totalCourses: 256,
      popularCourses: [
        { name: "Computer Science", students: 1200 },
        { name: "Business Administration", students: 980 },
        { name: "Environmental Studies", students: 750 },
      ],
    },
    {
      id: 2,
      name: "Coastal Tech Institute",
      location: "Seaside, OR",
      established: 1978,
      collegesCount: 6,
      totalCourses: 180,
      popularCourses: [
        { name: "Marine Biology", students: 850 },
        { name: "Oceanography", students: 720 },
        { name: "Coastal Engineering", students: 590 },
      ],
    },
    {
      id: 3,
      name: "Mountain View College",
      location: "Alpine, CO",
      established: 1982,
      collegesCount: 5,
      totalCourses: 150,
      popularCourses: [
        { name: "Environmental Science", students: 680 },
        { name: "Outdoor Recreation", students: 550 },
        { name: "Geology", students: 480 },
      ],
    },
    {
      id: 4,
      name: "Sunnyvale University",
      location: "Sunnyvale, AZ",
      established: 1990,
      collegesCount: 7,
      totalCourses: 210,
      popularCourses: [
        { name: "Renewable Energy", students: 920 },
        { name: "Sustainable Agriculture", students: 780 },
        { name: "Desert Ecology", students: 640 },
      ],
    },
    {
      id: 5,
      name: "Lakeside College",
      location: "Lakeside, MI",
      established: 2000,
      collegesCount: 4,
      totalCourses: 120,
      popularCourses: [
        { name: "Civil Engineering", students: 620 },
        { name: "Information Technology", students: 530 },
        { name: "Psychology", students: 450 },
      ],
    },
    {
      id: 6,
      name: "Tech Valley University",
      location: "Hillsborough, NJ",
      established: 1995,
      collegesCount: 9,
      totalCourses: 310,
      popularCourses: [
        { name: "Artificial Intelligence", students: 1400 },
        { name: "Data Science", students: 1100 },
        { name: "Software Engineering", students: 950 },
      ],
    },
    {
      id: 7,
      name: "Pine Ridge University",
      location: "Pine Ridge, NC",
      established: 1988,
      collegesCount: 6,
      totalCourses: 200,
      popularCourses: [
        { name: "Nursing", students: 1020 },
        { name: "Public Health", students: 880 },
        { name: "Medical Laboratory Science", students: 740 },
      ],
    },
    {
      id: 8,
      name: "Riverstone Academy",
      location: "Clearwater, FL",
      established: 1972,
      collegesCount: 5,
      totalCourses: 160,
      popularCourses: [
        { name: "Marine Biology", students: 750 },
        { name: "Environmental Management", students: 650 },
        { name: "Ecology", students: 590 },
      ],
    },
    {
      id: 9,
      name: "Greenwich University",
      location: "Greenwich, CT",
      established: 2005,
      collegesCount: 7,
      totalCourses: 230,
      popularCourses: [
        { name: "International Relations", students: 980 },
        { name: "Economics", students: 850 },
        { name: "Political Science", students: 720 },
      ],
    },
    {
      id: 10,
      name: "Blue Mountain University",
      location: "Blue Ridge, WV",
      established: 2010,
      collegesCount: 3,
      totalCourses: 90,
      popularCourses: [
        { name: "Outdoor Leadership", students: 400 },
        { name: "Conservation Science", students: 350 },
        { name: "Adventure Tourism", students: 280 },
      ],
    },
  ];

  return (
    <>
     
      <div className="bg-[var(--active-color)] ">
        <div className=" both-side-padding !container mx-auto ">
          <div className="flex flex-col py-5 md:py-0 md:flex-row md:justify-between h-full items-center text-white gap-3">
            <div className="md:w-[80%]">
              <h1 className="md:text-[27px] text-[20px] font-raleway font-bold">
                List of Universities
              </h1>
            </div>
            <div className="hidden md:block">
              <img
                loading="lazy"
                src="/Others/exam.png"
                alt=""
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
          <div className=" h-full max-h-[calc(100vh-93px)] overflow-hidden  pt-3 sticky top-[93px] z-10 md:w-[30%]  lg:w-[25%]">
            <MajorFilter filterArray={"college"} />
          </div>
          <div className=" w-full pt-1 md:w-[75%]">
            <div className="flex items-center sticky z-10 top-[93px] bg-white border rounded-lg px-3">
              <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
              <input
                type="search"
                placeholder="Search University..."
                className={
                  "flex h-10 w-full border-none  focus:outline-none focus:border-none rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-neutral-500 disabled:cursor-not-allowed disabled:opacity-50 dark:placeholder:text-neutral-400"
                }
              />
            </div>
            <div className="flex gap-2 text-xs font-semibold text-[var(--active-color)] mt-1 px-2 ">
              <button className="hover:underline">JeeMain</button>
              <button className="hover:underline">NEET</button>
              <button className="hover:underline">CAT</button>
              <button className="hover:underline">GATE</button>
              <button className="hover:underline">JEE Advanced</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2  gap-6  mt-3">
              {universitiesData.map((university, index) => (
                <UniversityListingCard key={index} {...university} />
              ))}
            </div>
            {/* load more button */}
            <div className="flex justify-center mt-5 my-4">
              <button className="py-2 px-3  whitespace-nowrap text-xs  border border-[var(--active-color)] text-[var(--active-color)] hover:text-white hover:bg-[var(--active-color)] hover:shadow-lg hover:shadow-[var(--active-color)] font-raleway font-semibold rounded-lg transition-all duration-200 ease-in-out capitalize ">
                Load More Universities
              </button>
            </div>

            <div className="px-2 py-3 my-3 border rounded-lg bg-[var(--college-card-bg-color)]">
              <h2 className="text-lg text-[var(--active-color)] font-raleway font-bold capitalize ">
                Trending Courses
              </h2>
              <p className="text-md">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Et,
                adipisci.
              </p>
              <div className="mt-2 flex overflow-hidden overflow-x-auto hide-scroll gap-2  ">
                {trendingCollegeDegrees.map((degree, index) => (
                  <SmButton key={index} object={degree} />
                ))}
              </div>
            </div>
            <div className="px-2 py-3 my-5 border rounded-lg ">
              <h2 className="text-lg text-[var(--active-color)] font-raleway font-bold capitalize ">
                Previous Year Questions Papers
              </h2>
              <p className="text-md">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Et,
                adipisci.
              </p>
              <div className="mt-2 flex overflow-hidden overflow-x-auto hide-scroll gap-2  ">
                {trendingExams.map((degree, index) => (
                  <SmButton key={index} object={"#" + degree} />
                ))}
              </div>
              <div>
                <PreviousExamPaperSlider object={previousYearQuestionPapers} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
