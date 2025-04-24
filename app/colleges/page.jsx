import CollegeCardsFilled from "@/components/CombinedDetails/CollegeCardsFilled";
import CollegeCardSlide from "@/components/MajorComponents/CollegeCardSlide";
import MajorFilter from "@/components/MajorComponents/MajorFilter";
import News from "@/components/MajorComponents/News";
import ShortFilter from "@/components/MajorComponents/ShortFilter";

import dummyColleges from "@/app/constant";


export async function generateMetadata() {
  const frontend_url =
    process.env.NEXT_PUBLIC_FRONTEND_URL || "https://admissionwala.com";
  const default_img = `${frontend_url}/meta_img/default.webp`;
  const url = `${frontend_url}/colleges`;

  const title = "Top Colleges in India 2025 – Explore Engineering, Medical, & More | AdmissionWala";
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
      card:  default_img,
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

const CollegeList = ({ searchParams }) => {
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
      description:
        "The grant supports innovative research in renewable energy.",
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

  console.log('searchParamsgnbhnmnj', searchParams);
  return (
    <>
      {/* Banner */}
      <div className="h-[200px] md:h-[250px] relative">
        <img
          loading="lazy"
          src="/Banner-img/college-list.png"
          alt=""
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
            <MajorFilter filterPageName={'college'} searchParams={searchParams} />
          </div>
          <div className="pt-1 flex-1">
            <CollegeCardsFilled />
          </div>
        </div>

        <h2
          data-aos="fade-right"
          className="text-lg md:text-xl mt-3 font-raleway font-bold capitalize "
        >
          <span className=" ">College Under 100</span> km around your search
        </h2>
        <CollegeCardSlide object={dummyColleges} />
      </div>
      <div className=" mt-5 both-side-padding !container mx-auto">
        <h2
          data-aos="fade-right"
          className="text-lg mb-5 font-raleway font-bold"
        >
          <span className="">College</span> Related News
        </h2>
        <News object={collegeNews} />
      </div>
      <div className="both-side-padding mt-3 mb-5 !container mx-auto"></div>
    </>
  );
};

export default CollegeList;
