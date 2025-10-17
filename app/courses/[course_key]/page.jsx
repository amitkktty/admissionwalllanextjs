import dynamic from 'next/dynamic';

// Dynamically import components
const CommentForm = dynamic(() => import("@/components/MajorComponents/CommentForm"));
const CourseDetails = dynamic(() => import("@/components/MajorComponents/CourseDetails"));
const DetailsTabs = dynamic(() => import("@/components/MajorComponents/DetailsTabs"));
const MajorAccordion = dynamic(() => import("@/components/MajorComponents/MajorAccordion"));
const MajorTable = dynamic(() => import("@/components/MajorComponents/MajorTable"));
const MajorTimeLine = dynamic(() => import("@/components/MajorComponents/MajorTimeLine"));
const News = dynamic(() => import("@/components/MajorComponents/News"));
const TrendingCourses = dynamic(() => import("@/components/TrendingCourses"));
const TrendingExams = dynamic(() => import("@/components/TrendingExams"));
const CollegeDetailsNews = dynamic(() => import("@/components/CollegeDetailsNews"));
const AskQuestionSection = dynamic(() => import("@/components/MajorComponents/AskQuestionSection"));
// Regular imports for helper functions
import { removeDoubleQuotes } from "@/app/helperFuncions";

export async function generateMetadata({ params }) {
  const frontend_url = process.env.NEXT_PUBLIC_FRONTEND_URL;
  const default_img = `${frontend_url}/meta_img/default.webp`;

  const id_slug = params.course_key.split("-")[0];
  const slug = params.course_key;
  const url = `${frontend_url}/courses/${slug}`;

  const res = await fetch(
    `${frontend_url}/api/seo/data?table=tbl_course&${isNaN(id_slug) ? `slug=${slug}` : `id=${id_slug}`}`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    return {
      title: "Course Not Found | AdmissionWala",
      description: "Sorry, we couldn’t find the course you’re looking for.",
    };
  }

  const data = await res.json();
  const seo = data.data || {};

  const title =
    seo.title ||
    seo.meta_title ||
    "Explore Course Details, Colleges & Admission Info | AdmissionWala";
  const description =
    seo.description ||
    seo.meta_description ||
    "Discover detailed information about the course including top colleges, eligibility, fees, placements, and application process. Start your admission journey today.";
  const image = seo.og_image || default_img;

  const jsonLdBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${frontend_url}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Courses",
        item: `${frontend_url}/courses`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: title,
        item: url,
      },
    ],
  };

  return {
    title,
    description,
    keywords: seo.meta_keyword?.split(",") || [],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: seo.og_title || title,
      description: seo.og_description || description,
      url,
      siteName: "AdmissionWala",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: seo.og_image || default_img,
      title: seo.og_title || title,
      description: seo.og_description || description,
      images: [image],
    },
    other: {
      "ld-json-breadcrumb": JSON.stringify(jsonLdBreadcrumb),
    },
  };
}


const Course = async ({ params, searchParams }) => {
  const frontend_url = process.env.NEXT_PUBLIC_FRONTEND_URL;
  const server_url = process.env.NEXT_PUBLIC_SERVER_URL;
  const image_url = process.env.NEXT_PUBLIC_IMAGE_URL;

  const slug = params.course_key;
  const id = slug.split("-")[0];
  let course_id = null;
  if (!isNaN(id)) {
     course_id = parseInt(id);
  } else {
    const res_id = await fetch(
      `${frontend_url}/api/find-id-from-slug?table=tbl_course&slugColumn=slug&slugValue=${slug}`,
      {
        cache: "no-store",
      }
    );
    const res_id_data = await res_id.json();
    course_id = res_id_data.id;
  }

  if (!course_id) {
    return notFound();
  }


   // Extract the dynamic route parameter
  // const active = addSpacesBetweenWords(searchParams.active);

  async function fetchCourseData(key) {
    if (!key) {
      console.error("Invalid key: key is undefined or null.");
      return null;
    }
    const fullUrl = `https://api.admissionwala.com/api/fetch-data-by-column?key=12321&table_name=tbl_course&columns=&start=0&end=3&condition=id,${key}`;

    try {
      const response = await fetch(fullUrl, { method: "GET" });
      if (!response.ok) {
        console.error(
          `Failed to fetch college data. Status: ${response.status}`
        );
        throw new Error("Failed to fetch college data");
      }

      const { data } = await response.json();
      return data[0];
    } catch (error) {
      console.error("Error fetching data:", error.message);
      return null;
    }
  }
  async function fetchNewsData(key) {
    try {
      const full_url = `https://api.admissionwala.com/api/college-course-exam-category-news?course_id=${key}`;

      const response = await fetch(full_url, { method: "GET" });

      if (!response.ok) {
        console.error(
          `Failed to fetch college news. Status: ${response.status}`
        );
        throw new Error("Failed to fetch college data");
      }

      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error("Error fetching data:", error.message);
      return null;
    }
  }
  async function fetchFaqData(key) {
    try {
      const full_url = `https://api.admissionwala.com/api/college-course-exam-faq??course_id=${key}`;

      const response = await fetch(full_url, { method: "GET" });

      if (!response.ok) {
        console.error(
          `Failed to fetch college news. Status: ${response.status}`
        );
        throw new Error("Failed to fetch college data");
      }

      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error("Error fetching data:", error.message);
      return null;
    }
  }
  const courseData = await fetchCourseData(course_id);
  const newsData = await fetchNewsData(course_id);
  const faqData = await fetchFaqData(course_id)

  const bTechCourseHighlight = {
    heading: "B.Tech Course Highlight",
    description:
      "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Veritatis, officiis! Animi assumenda, dolor nihil eum quia hic unde iure ipsa laborum earum omnis, numquam, amet harum quis ipsum vero laudantium deleniti? Distinctio libero modi corporis qui harum, odit possimus nisi sed inventore voluptates dolores atque nemo minus accusamus officiis! Quam repellendus incidunt rerum minus illo hic magni aspernatur deserunt doloremque animi at cumque repudiandae ratione fuga reiciendis doloribus, similique numquam dignissimos quis eos labore veritatis odio molestiae. Sint, aliquid delectus blanditiis eos officia nulla fugiat iusto architecto consequuntur ipsam, dolores dolore aspernatur dignissimos, impedit cumque reprehenderit suscipit. Adipisci, quasi atque.",
    columns: ["Particulars", "Details"],
    rows: [
      {
        particulars: "Course Name",
        details: "Bachelor of Technology (B.Tech)",
      },
      { particulars: "Duration", details: "4 Years" },
      {
        particulars: "Eligibility",
        details: "10+2 with Physics, Chemistry, and Mathematics",
      },
      {
        particulars: "Admission Process",
        details: "Entrance Exam (e.g., JEE Main, State Level Exams)",
      },
      {
        particulars: "Average Course Fee",
        details: "₹1,00,000 - ₹5,00,000 per year",
      },
      {
        particulars: "Top Specializations",
        details:
          "Computer Science, Mechanical, Civil, Electrical, Electronics, IT",
      },
      {
        particulars: "Average Starting Salary",
        details: "₹3,00,000 - ₹12,00,000 per annum",
      },
      {
        particulars: "Top Recruiters",
        details:
          "TCS, Infosys, Wipro, L&T, Amazon, Microsoft, Google, Reliance",
      },
      {
        particulars: "Higher Studies Options",
        details: "M.Tech, MBA, MS, PhD",
      },
      {
        particulars: "Job Roles",
        details:
          "Software Engineer, Mechanical Engineer, Data Analyst, Project Manager, Design Engineer",
      },
      {
        particulars: "Internship Opportunities",
        details:
          "Mandatory internships in the 3rd or 4th year as per the curriculum",
      },
      { particulars: "Mode of Study", details: "Full-time, Part-time, Online" },
      { particulars: "Accreditation", details: "AICTE, NAAC, NBA" },
      {
        particulars: "Major Exams Accepted",
        details: "JEE Main, JEE Advanced, BITSAT, SRMJEEE, VITEEE, State CETs",
      },
      {
        particulars: "Scholarship Options",
        details: "Merit-based, Need-based, State/College-specific scholarships",
      },
      {
        particulars: "Core Subjects",
        details:
          "Mathematics, Physics, Engineering Mechanics, Programming, Thermodynamics",
      },
      {
        particulars: "Elective Courses",
        details:
          "Artificial Intelligence, Robotics, Cloud Computing, IoT, Data Science",
      },
      {
        particulars: "Laboratory Facilities",
        details:
          "Computer Labs, Mechanical Workshops, Electronics Labs, Civil Labs",
      },
      {
        particulars: "Global Opportunities",
        details:
          "Exchange programs, internships, and collaborations with foreign universities",
      },
      {
        particulars: "Placement Support",
        details:
          "Dedicated placement cell with mock interviews and resume building sessions",
      },
      {
        particulars: "Campus Amenities",
        details: "Hostels, Wi-Fi, Sports Complex, Libraries, Cafeteria",
      },
    ],
  };
  const bTechSpecializations = {
    heading: "List of Popular B Tech Specializations in India",
    description:
      "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Veritatis, officiis! Animi assumenda, dolor nihil eum quia hic unde iure ipsa laborum earum omnis, numquam, amet harum quis ipsum vero laudantium deleniti? Distinctio libero modi corporis qui harum, odit possimus nisi sed inventore voluptates dolores atque nemo minus accusamus officiis! Quam repellendus incidunt rerum minus illo hic magni aspernatur deserunt doloremque animi at cumque repudiandae ratione fuga reiciendis doloribus, similique numquam dignissimos quis eos labore veritatis odio molestiae. Sint, aliquid delectus blanditiis eos officia nulla fugiat iusto architecto consequuntur ipsam, dolores dolore aspernatur dignissimos, impedit cumque reprehenderit suscipit. Adipisci, quasi atque.",
    columns: ["Specialization", "Details"],
    rows: [
      {
        specialization: "Computer Science and Engineering (CSE)",
        details:
          "Focus: Software & AI. Jobs: Developer, Data Scientist. Salary: ₹4-10 LPA.",
      },
      {
        specialization: "Mechanical Engineering",
        details:
          "Focus: Machines & Design. Jobs: Design Engineer, Maintenance Engineer. Salary: ₹3-8 LPA.",
      },
      {
        specialization: "Electronics and Communication Engineering (ECE)",
        details:
          "Focus: Circuits & Communication. Jobs: ECE Engineer, IoT Specialist. Salary: ₹3.5-9 LPA.",
      },
      {
        specialization: "Civil Engineering",
        details:
          "Focus: Infrastructure. Jobs: Civil Engineer, Project Manager. Salary: ₹3-6.5 LPA.",
      },
      {
        specialization: "Biotechnology",
        details:
          "Focus: Bio & Tech. Jobs: Biotechnologist, Lab Scientist. Salary: ₹3-6 LPA.",
      },
      {
        specialization: "Data Science and AI",
        details:
          "Focus: Big Data & ML. Jobs: Data Scientist, AI Engineer. Salary: ₹5-15 LPA.",
      },
      {
        specialization: "Chemical Engineering",
        details:
          "Focus: Chemicals & Processes. Jobs: Process Engineer, R&D Scientist. Salary: ₹3-7 LPA.",
      },
      {
        specialization: "Petroleum Engineering",
        details:
          "Focus: Oil & Gas. Jobs: Petroleum Engineer. Salary: ₹6-15 LPA.",
      },
      {
        specialization: "Environmental Engineering",
        details:
          "Focus: Sustainability. Jobs: Env Engineer, Consultant. Salary: ₹3-7 LPA.",
      },
      {
        specialization: "Aerospace Engineering",
        details:
          "Focus: Aircraft & Spacecraft. Jobs: Aerospace Engineer. Salary: ₹5-12 LPA.",
      },
      {
        specialization: "Electrical Engineering",
        details:
          "Focus: Power Systems. Jobs: Electrical Engineer. Salary: ₹3-8 LPA.",
      },
      {
        specialization: "Information Technology (IT)",
        details:
          "Focus: Software Systems. Jobs: IT Analyst, Developer. Salary: ₹4-9 LPA.",
      },
      {
        specialization: "Automobile Engineering",
        details:
          "Focus: Vehicles. Jobs: Auto Engineer, Design Specialist. Salary: ₹3-7 LPA.",
      },
      {
        specialization: "Mining Engineering",
        details:
          "Focus: Resource Extraction. Jobs: Mining Engineer. Salary: ₹5-10 LPA.",
      },
      {
        specialization: "Robotics Engineering",
        details:
          "Focus: Automation & Robots. Jobs: Robotics Engineer. Salary: ₹6-12 LPA.",
      },
      {
        specialization: "Marine Engineering",
        details:
          "Focus: Ships & Navigation. Jobs: Marine Engineer. Salary: ₹4-10 LPA.",
      },
      {
        specialization: "Textile Engineering",
        details:
          "Focus: Fabrics & Design. Jobs: Textile Engineer. Salary: ₹3-6 LPA.",
      },
      {
        specialization: "Agricultural Engineering",
        details: "Focus: Agri & Tech. Jobs: Agri Engineer. Salary: ₹3-7 LPA.",
      },
      {
        specialization: "Biomedical Engineering",
        details:
          "Focus: Med-Tech Integration. Jobs: Biomedical Engineer. Salary: ₹4-8 LPA.",
      },
      {
        specialization: "Nanotechnology",
        details:
          "Focus: Nano Science. Jobs: Nanotech Scientist. Salary: ₹5-12 LPA.",
      },
    ],
  };
  const examDetails = {
    heading: "Latest Updates On B.Tech Entrance Exam In 2024",
    description:
      "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Veritatis, officiis! Animi assumenda, dolor nihil eum quia hic unde iure ipsa laborum earum omnis, numquam, amet harum quis ipsum vero laudantium deleniti? Distinctio libero modi corporis qui harum, odit possimus nisi sed inventore voluptates dolores atque nemo minus accusamus officiis! Quam repellendus incidunt rerum minus illo hic magni aspernatur deserunt doloremque animi at cumque repudiandae ratione fuga reiciendis doloribus, similique numquam dignissimos quis eos labore veritatis odio molestiae. Sint, aliquid delectus blanditiis eos officia nulla fugiat iusto architecto consequuntur ipsam, dolores dolore aspernatur dignissimos, impedit cumque reprehenderit suscipit. Adipisci, quasi atque.",
    columns: [
      "Exams",
      "What Exam For?",
      "Type of Exam",
      "Mode of Exam",
      "Date",
    ],
    rows: [
      {
        exams: "JEE Main",
        "what exam for?": "Engineering (B.Tech/B.E)",
        "type of exam": "National Level",
        "mode of exam": "Online (Computer-Based Test)",
        date: "April 2024",
      },
      {
        exams: "NEET",
        "what exam for?": "Medical (MBBS/BDS)",
        "type of exam": "National Level",
        "mode of exam": "Offline (Pen and Paper)",
        date: "May 2024",
      },
      {
        exams: "CAT",
        "what exam for?": "Management (MBA/PGDM)",
        "type of exam": "National Level",
        "mode of exam": "Online (Computer-Based Test)",
        date: "November 2024",
      },
      {
        exams: "GATE",
        "what exam for?": "Postgraduate Engineering (M.Tech/ME)",
        "type of exam": "National Level",
        "mode of exam": "Online (Computer-Based Test)",
        date: "February 2024",
      },
      {
        exams: "CLAT",
        "what exam for?": "Law (LLB/LLM)",
        "type of exam": "National Level",
        "mode of exam": "Offline (Pen and Paper)",
        date: "December 2023",
      },
      {
        exams: "UPSC CSE",
        "what exam for?": "Civil Services (IAS/IPS/IFS)",
        "type of exam": "National Level",
        "mode of exam": "Offline (Pen and Paper)",
        date: "May 2024 (Prelims)",
      },
      {
        exams: "MAT",
        "what exam for?": "Management (MBA)",
        "type of exam": "National Level",
        "mode of exam": "Online/Offline (Both Available)",
        date: "December 2023",
      },
      {
        exams: "CUET",
        "what exam for?": "Undergraduate Programs",
        "type of exam": "National Level",
        "mode of exam": "Online (Computer-Based Test)",
        date: "June 2024",
      },
      {
        exams: "XAT",
        "what exam for?": "Management (MBA/PGDM)",
        "type of exam": "National Level",
        "mode of exam": "Online (Computer-Based Test)",
        date: "January 2024",
      },
      {
        exams: "SNAP",
        "what exam for?": "Management (MBA)",
        "type of exam": "University Level (Symbiosis)",
        "mode of exam": "Online (Computer-Based Test)",
        date: "December 2023",
      },
      {
        exams: "BITSAT",
        "what exam for?": "Engineering (B.Tech/B.E)",
        "type of exam": "University Level (BITS Pilani)",
        "mode of exam": "Online (Computer-Based Test)",
        date: "June 2024",
      },
      {
        exams: "VITEEE",
        "what exam for?": "Engineering (B.Tech/B.E)",
        "type of exam": "University Level (VIT University)",
        "mode of exam": "Online (Computer-Based Test)",
        date: "April 2024",
      },
      {
        exams: "ICAR AIEEA",
        "what exam for?": "Agriculture (B.Sc/M.Sc)",
        "type of exam": "National Level",
        "mode of exam": "Online (Computer-Based Test)",
        date: "July 2024",
      },
      {
        exams: "NATA",
        "what exam for?": "Architecture (B.Arch)",
        "type of exam": "National Level",
        "mode of exam": "Online (Computer-Based Test)",
        date: "April 2024",
      },
      {
        exams: "IIFT",
        "what exam for?": "Management (MBA - International Business)",
        "type of exam": "National Level",
        "mode of exam": "Online (Computer-Based Test)",
        date: "December 2023",
      },
      {
        exams: "SSC CGL",
        "what exam for?": "Government Jobs",
        "type of exam": "National Level",
        "mode of exam": "Online (Computer-Based Test)",
        date: "August 2024",
      },
      {
        exams: "NCHM JEE",
        "what exam for?": "Hospitality (BHMCT)",
        "type of exam": "National Level",
        "mode of exam": "Online (Computer-Based Test)",
        date: "May 2024",
      },
      {
        exams: "LSAT India",
        "what exam for?": "Law (LLB)",
        "type of exam": "National Level",
        "mode of exam": "Online (Computer-Based Test)",
        date: "January 2024",
      },
      {
        exams: "AIIMS INI CET",
        "what exam for?": "Medical (MD/MS/M.Ch)",
        "type of exam": "National Level",
        "mode of exam": "Online (Computer-Based Test)",
        date: "May 2024",
      },
      {
        exams: "ACT",
        "what exam for?": "Undergraduate (Global Admissions)",
        "type of exam": "International Level",
        "mode of exam": "Online/Offline",
        date: "Multiple Dates (2024)",
      },
    ],
  };


  const timeline = [
    "Research",
    "Eligibility",
    "Application",
    "Selection",
    "Counselling",
    "Payment",
  ];
  const tabs = [
    "Overview",
    "Syllabus",
    "Fee Structure",
    "Placement",
    "Popular Course",
  ];

  return (
    <>
     
      <div className="md:py-8 md:pb-12 pb-5 pt-3 bg-[var(--active-color)] ">
        <div className=" both-side-padding !container mx-auto ">
          <div className="flex flex-col md:flex-row md:justify-between h-full items-center text-white gap-3">
            <div className="md:w-[80%]">
              <h1 className="md:text-[27px] text-[20px] font-raleway font-bold">
                {removeDoubleQuotes(courseData.course_short_name)} (
                {removeDoubleQuotes(courseData.course_name)})
              </h1>
              <p className="text-sm">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Labore
                tempora reprehenderit optio maxime et corporis voluptate,
                voluptas harum provident qui eum at, tenetur facilis aut
                similique sit? Ea, omnis adipisci!
              </p>
            </div>
            <div>
              <button className=" capitalize whitespace-nowrap bg-[var(--h-bg-color)] text-white py-3 px-5 hover:text-[var(--active-color)] hover:bg-white rounded-lg font-raleway font-semibold text-xs  border-[1px] border-white transition-all duration-200 ease-in ">
                free counselling
              </button>
            </div>
          </div>
        </div>
      </div>
      <DetailsTabs object={tabs} />
      <div className=" both-side-padding overflow-visible !container mx-auto gap-5 flex flex-col md:flex-row mt-3 ">
        <div className=" md:flex-1 pb-6  rounded-lg bg-white">
          <CourseDetails />
        </div>
        <div className=" md:w-[35%] lg:w-[28%] space-y-5 md:h-full md:max-h-[calc(100vh-125px)] md:overflow-hidden md:overflow-y-auto md:sticky md:top-[125px] md:z-10">
          {newsData?.latest.length > 0 && (
            <div className=" py-3 rounded-lg bg-[var(--college-card-bg-color)]">
              <h3 className="text-lg  font-bold px-2">Latest News</h3>
              <CollegeDetailsNews object={newsData.latest} />
            </div>
          )}
          {newsData?.trending.length > 0 && (
            <div className=" py-3 rounded-lg bg-[var(--college-card-bg-color)]">
              <h3 className="text-lg  font-bold px-2">Trending News</h3>
              <CollegeDetailsNews object={newsData.trending} />
            </div>
          )}
          {newsData?.popular.length > 0 && (
            <div className=" py-3 rounded-lg bg-[var(--college-card-bg-color)]">
              <h3 className="text-lg  font-bold px-2">Popular News</h3>
              <CollegeDetailsNews object={newsData.popular} />
            </div>
          )}
        </div>
      </div>

      <div className="bg-[var(--active-color)] relative py-1 mt-4">
        <div className="both-side-padding py-10 md:py-0 !container mx-auto flex justify-between items-center">
          <div>
            <p className="text-[var(--muted-color)] text-sm">
              Can&apos;t find right guidance?
            </p>
            <p className="text-md text-white">
              No Problem! Speak to our experts safely from your home.
            </p>
            <button className=" mt-3 whitespace-nowrap bg-[var(--h-bg-color)] text-white py-3 px-5 hover:text-[var(--active-color)] hover:bg-white rounded-lg font-raleway font-semibold text-xs  border-[1px] border-white transition-all duration-200 ease-in ">
              Request a call back
            </button>
          </div>
          <div className=" hidden md:block relative">
            <img
              loading="lazy"
              src="/course-page/call-back-r-img.png"
              alt="course"
              className="h-[250px] object-contain"
            />
            <img
              loading="lazy"
              src="/course-page/Blob-b.png"
              alt="Blob-b"
              className=" absolute -bottom-1 left-[-58%]"
            />
          </div>
        </div>
        <img
          loading="lazy"
          src="/course-page/Blob-l.png"
          alt="Blob-l"
          className=" absolute top-3 h-[250px]"
        />
        <img
          loading="lazy"
          src="/course-page/Blob-t.png"
          alt="Blob-t"
          className=" absolute hidden md:block top-0 right-0 h-[80px]"
        />
      </div>
      {/* <RecommendedColleges /> */}
      <div className="both-side-padding !container mx-auto">
        <div className="p-3 pb-6 rounded-lg mt-5 bg-[var(--college-card-bg-color)]">
          <MajorTable tableData={bTechCourseHighlight} />
        </div>
      </div>

      <div className="bg-[var(--active-color)] relative py-1 mt-4">
        <div className="both-side-padding py-10 md:py-0 !container mx-auto flex justify-between items-center">
          <div>
            <p className="text-[var(--muted-color)] text-sm">
              Don&apos;t Miss Anything!
            </p>
            <p className="text-md text-white">
              Subscribe now and get latest updates on college news, exam and
              much more.
            </p>
            <button className=" mt-3 whitespace-nowrap bg-[var(--h-bg-color)] text-white py-3 px-5 hover:text-[var(--active-color)] hover:bg-white rounded-lg font-raleway font-semibold text-xs  border-[1px] border-white transition-all duration-200 ease-in ">
              Subscribe Now
            </button>
          </div>
          <div className=" hidden md:block relative">
            <img
              loading="lazy"
              src="/course-page/call-back-r-img.png"
              alt="course"
              className="h-[250px] object-contain"
            />
            <img
              loading="lazy"
              src="/course-page/Blob-b.png"
              alt="Blob-b"
              className=" absolute -bottom-1 left-[-58%]"
            />
          </div>
        </div>
        <img
          loading="lazy"
          src="/course-page/Blob-l.png"
          alt="Blob-l"
          className=" absolute top-3 h-[250px]"
        />
        <img
          loading="lazy"
          src="/course-page/Blob-t.png"
          alt="Blob-t"
          className=" absolute hidden md:block top-0 right-0 h-[80px]"
        />
      </div>

      <div className="both-side-padding !container mx-auto">
        <div className="p-3 pb-6 rounded-lg mt-3 bg-[var(--college-card-bg-color)]">
          <MajorTable tableData={bTechSpecializations} />
          <h3 className="text-md font-semibold mt-3 ">Content List</h3>
          <ul className="list-disc pl-8 text-sm text-[var(--muted-color)]">
            <li>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut,
              fuga?
            </li>
            <li>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut,
              fuga?
            </li>
            <li>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut,
              fuga?
            </li>
            <li>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut,
              fuga?
            </li>
            <li>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut,
              fuga?
            </li>
            <li>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut,
              fuga?
            </li>
            <li>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut,
              fuga?
            </li>
            <li>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut,
              fuga?
            </li>
            <li>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut,
              fuga?
            </li>
            <li>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut,
              fuga?
            </li>
            <li>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut,
              fuga?
            </li>
            <li>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut,
              fuga?
            </li>
          </ul>
        </div>
        <div className="p-3 pb-6 rounded-lg mt-5 bg-[var(--college-card-bg-color)]">
          <MajorTable tableData={examDetails} />
        </div>
      </div>
      <div className="both-side-padding mt-5 !container mx-auto">
        <div className="bg-[var(--college-card-bg-color)] p-3 pb-6 rounded-lg">
          <h2 className="text-lg md:text-xl mt-3 font-raleway font-bold capitalize ">
            <span className=" ">B.Tech Adimission</span> Process{" "}
            {new Date().getFullYear()}{" "}
          </h2>
          <p className="text-sm text-[var(--muted-color)] mt-3 ">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci
            aliquid optio vitae amet repudiandae laborum suscipit praesentium!
            Nulla sapiente enim nesciunt mollitia quidem accusantium ea aperiam
            vitae repellendus commodi, recusandae error modi consequuntur, velit
            perspiciatis quisquam accusamus quasi nemo labore fugiat aliquam
            deserunt esse provident explicabo? Ut debitis repudiandae voluptas
            nemo beatae hic distinctio provident, iusto laudantium? Possimus
            iusto illo cumque id, saepe ea corrupti expedita dignissimos nostrum
            dolore repudiandae exercitationem obcaecati culpa? Non voluptate,
            dolorem facere dolores assumenda minus alias inventore earum
            mollitia id, nemo molestiae blanditiis iste velit recusandae
            consequatur ea necessitatibus voluptatum natus dignissimos amet
            placeat culpa.
          </p>
        </div>
        <MajorTimeLine object={timeline} />

        <div className="bg-[var(--college-card-bg-color)] p-3 pb-6 rounded-lg">
          <h2 className="text-lg md:text-xl mt-3 font-raleway font-bold capitalize ">
            <span className=" ">B.Tech Admission </span> Entarance{" "}
          </h2>
          <p className="text-sm text-[var(--muted-color)] mt-3 ">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eaque,
            sequi.
          </p>
          <ul className="list-disc mt-3 pl-8 text-sm text-[var(--muted-color)]">
            <li>Lorem ipsum dolor sit amet consectetur.</li>
            <li>Lorem ipsum dolor sit amet consectetur.</li>
            <li>Lorem ipsum dolor sit amet consectetur.</li>
            <li>Lorem ipsum dolor sit amet consectetur.</li>
            <li>Lorem ipsum dolor sit amet consectetur.</li>
            <li>Lorem ipsum dolor sit amet consectetur.</li>
            <li>Lorem ipsum dolor sit amet consectetur.</li>
            <li>Lorem ipsum dolor sit amet consectetur.</li>
          </ul>
        </div>

        <div className="bg-[var(--college-card-bg-color)] mt-5 p-3 pb-6 rounded-lg">
          <h2 className="text-lg md:text-xl mt-3 font-raleway font-bold capitalize ">
            <span className=" ">BTech Admission </span> via Lateral Entry{" "}
          </h2>
          <p className="text-sm text-[var(--muted-color)] mt-3 ">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci
            aliquid optio vitae amet repudiandae laborum suscipit praesentium!
            Nulla sapiente enim nesciunt mollitia quidem accusantium ea aperiam
            vitae repellendus commodi, recusandae error modi consequuntur, velit
            perspiciatis quisquam accusamus quasi nemo labore fugiat aliquam
            deserunt esse provident explicabo? Ut debitis repudiandae voluptas
            nemo beatae hic distinctio provident, iusto laudantium? Possimus
            iusto illo cumque id, saepe ea corrupti expedita dignissimos nostrum
            dolore repudiandae exercitationem obcaecati culpa? Non voluptate,
            dolorem facere dolores assumenda minus alias inventore earum
            mollitia id, nemo molestiae blanditiis iste velit recusandae
            consequatur ea necessitatibus voluptatum natus dignissimos amet
            placeat culpa.
          </p>
        </div>
        <div className="bg-[var(--college-card-bg-color)] mt-5 p-3 pb-6 rounded-lg">
          <h2 className="text-lg md:text-xl mt-3 font-raleway font-bold capitalize ">
            <span className=" ">B.Tech Eligibility </span> Criteria{" "}
          </h2>
          <p className="text-sm mt-3 text-[var(--muted-color)]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat
            necessitatibus ducimus architecto doloremque eaque! Ex beatae
            officia ducimus odio? Tempore possimus sunt nostrum omnis autem,
            veniam sed eius cumque atque, magnam placeat provident tenetur rem
            dolorem neque maiores quasi? Asperiores accusamus doloremque
            veritatis debitis, deserunt corporis assumenda id impedit?
            Veritatis.
          </p>
          <ul className="list-disc pl-8 mt-3 text-sm text-[var(--muted-color)]">
            <li>Lorem ipsum dolor sit amet consectetur.</li>
            <li>Lorem ipsum dolor sit amet consectetur.</li>
            <li>Lorem ipsum dolor sit amet consectetur.</li>
            <li>Lorem ipsum dolor sit amet consectetur.</li>
            <li>Lorem ipsum dolor sit amet consectetur.</li>
            <li>Lorem ipsum dolor sit amet consectetur.</li>
            <li>Lorem ipsum dolor sit amet consectetur.</li>
            <li>Lorem ipsum dolor sit amet consectetur.</li>
          </ul>
        </div>
      </div>

      <AskQuestionSection />

      <div className=" mt-5 both-side-padding !container mx-auto">
        <h2 className="text-lg mb-5 font-raleway font-bold">
          <span className="">College</span> Related News
        </h2>
        <News />
      </div>

      <div className="both-side-padding mt-3 mb-5 !container mx-auto">
        <div className="flex mb-5 flex-col md:flex-row gap-8 justify-between">
          <div className="w-full order-2 md:order-none border px-2 py-4 bg-white md:px-4 rounded-lg h-full">
            <TrendingCourses />
          </div>
          <div className="w-full order-1 border px-2 py-4 md:px-4 bg-white rounded-lg h-full">
            <TrendingExams />
          </div>
        </div>
        <CommentForm />
      </div>
      <div className="both-side-padding mb-5 !container mx-auto">
        <div className="mt-5 ">
          <h2 className="text-lg mb-5 font-raleway font-bold">
            <span className="">FaQ&apos;S</span> About {removeDoubleQuotes(courseData.course_short_name)} !
          </h2>
          <MajorAccordion object={faqData} />
          <p className="text-center font-raleway mt-4 text-sm font-semibold text-[var(--muted-color)]">
            Did you get your answer?
            <span className="text-[var(--active-color)] cursor-pointer hover:border-b-2 border-[var(--active-color)] ">
              {" "}
              Know More
            </span>
          </p>
        </div>
      </div>
    </>
  );
};

export default Course;
