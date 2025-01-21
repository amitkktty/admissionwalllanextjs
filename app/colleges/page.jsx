import CollegeCardsFilled from "@/components/CombinedDetails/CollegeCardsFilled";
import CollegeCardSlide from "@/components/MajorComponents/CollegeCardSlide";
import MajorFilter from "@/components/MajorComponents/MajorFilter";
import News from "@/components/MajorComponents/News";
import ShortFilter from "@/components/MajorComponents/ShortFilter";
import TrendingCourses from "@/components/TrendingCourses";
import TrendingExams from "@/components/TrendingExams";
const CollegeList = () => {
  const collegeUnderDistance = [
    {
      name: "Indian School of Business (ISB)",
      logoUrl:
        "https://static.collegedekho.com/static-up/images/college_listing/naac.bfc286a815cf.svg",
      rating: 9.7,
      popularCourse: "Executive MBA",
      courseFee: 3200000,
      reviewCount: 7000,
      location: "Hyderabad, Telangana",
      approvedBy: "AACSB, EQUIS, AMBA",
      establishedIn: 2001,
      collegeImg: "https://example.com/isb-campus-updated.jpg",
      description:
        "A globally recognized business school offering innovative and transformative management education.",
    },
    {
      name: "National Law School of India University (NLSIU)",
      logoUrl: "https://example.com/nlsiu-logo.jpg",
      rating: 9.5,
      popularCourse: "BA LLB (Hons.)",
      courseFee: 210000,
      reviewCount: 9500,
      location: "Bengaluru, Karnataka",
      approvedBy: "UGC, BCI",
      establishedIn: 1987,
      collegeImg: "https://example.com/nlsiu-campus-updated.jpg",
      description:
        "The premier institution for legal education in India, known for its excellent research and placements.",
    },
    {
      name: "Loyola College",
      logoUrl: "https://example.com/loyola-logo.jpg",
      rating: 9.3,
      popularCourse: "B.Com.",
      courseFee: 45000,
      reviewCount: 8000,
      location: "Chennai, Tamil Nadu",
      approvedBy: "UGC, NAAC (A++)",
      establishedIn: 1925,
      collegeImg: "https://example.com/loyola-campus-updated.jpg",
      description:
        "A top arts and science college in India with state-of-the-art facilities and a legacy of excellence.",
    },
    {
      name: "Indian Institute of Technology (IIT) Bombay",
      logoUrl: "https://example.com/iitb-logo.jpg",
      rating: 9.8,
      popularCourse: "B.Tech in Computer Science",
      courseFee: 250000,
      reviewCount: 12000,
      location: "Mumbai, Maharashtra",
      approvedBy: "UGC, AICTE",
      establishedIn: 1958,
      collegeImg: "https://example.com/iitb-campus.jpg",
      description:
        "One of India's top engineering institutions, known for world-class education and research.",
    },
    {
      name: "University of Delhi (DU)",
      logoUrl: "https://example.com/du-logo.jpg",
      rating: 9.1,
      popularCourse: "BA Economics (Hons.)",
      courseFee: 20000,
      reviewCount: 15000,
      location: "Delhi, Delhi",
      approvedBy: "UGC",
      establishedIn: 1922,
      collegeImg: "https://example.com/du-campus.jpg",
      description:
        "A prestigious university offering diverse programs and exceptional academic opportunities.",
    },
    {
      name: "Manipal Academy of Higher Education (MAHE)",
      logoUrl: "https://example.com/mahe-logo.jpg",
      rating: 9.4,
      popularCourse: "MBBS",
      courseFee: 1000000,
      reviewCount: 8900,
      location: "Manipal, Karnataka",
      approvedBy: "UGC, NAAC",
      establishedIn: 1953,
      collegeImg: "https://example.com/mahe-campus.jpg",
      description:
        "A renowned private university with global recognition in medical and engineering education.",
    },
    {
      name: "St. Stephen's College",
      logoUrl: "https://example.com/stephens-logo.jpg",
      rating: 9.2,
      popularCourse: "BA History (Hons.)",
      courseFee: 15000,
      reviewCount: 7500,
      location: "Delhi, Delhi",
      approvedBy: "UGC, NAAC",
      establishedIn: 1881,
      collegeImg: "https://example.com/stephens-campus.jpg",
      description:
        "A premier institution in liberal arts and sciences with a rich tradition of academic excellence.",
    },
    {
      name: "Christ University",
      logoUrl: "https://example.com/christ-logo.jpg",
      rating: 9.0,
      popularCourse: "BBA",
      courseFee: 300000,
      reviewCount: 8600,
      location: "Bengaluru, Karnataka",
      approvedBy: "UGC, NAAC (A+)",
      establishedIn: 1969,
      collegeImg: "https://example.com/christ-campus.jpg",
      description:
        "A multidisciplinary university known for its vibrant campus life and quality education.",
    },
  ];

  const collegeNews = [
    {
      title: "College Fest 2024: A Grand Celebration",
      date: "2024-12-13",
      imgUrl: "https://example.com/images/news_1.jpg",
      description:
        "A grand event celebrating culture and education, bringing together students from various disciplines to showcase their talents.",
      category: "college",
    },
    {
      title: "IIT Bombay Hosts Tech Meet 2024",
      date: "2024-11-22",
      imgUrl: "https://example.com/images/news_2.jpg",
      description:
        "A premier technical conference featuring keynote speakers from the industry and innovative student projects.",
      category: "college",
    },
    {
      title: "Christ University Celebrates Annual Day",
      date: "2024-10-05",
      imgUrl: "https://example.com/images/news_3.jpg",
      description:
        "An eventful day marking the achievements of students and faculty with cultural programs and awards.",
      category: "college",
    },
    {
      title: "DU Introduces New Undergraduate Programs",
      date: "2024-09-15",
      imgUrl: "https://example.com/images/news_4.jpg",
      description:
        "University of Delhi announces innovative undergraduate courses to adapt to modern educational needs.",
      category: "education",
    },
    {
      title: "St. Stephen's Organizes Alumni Reunion",
      date: "2024-08-25",
      imgUrl: "https://example.com/images/news_5.jpg",
      description:
        "A memorable gathering for alumni to reconnect and share their experiences.",
      category: "college",
    },
    {
      title: "National Law School Tops NIRF Rankings 2024",
      date: "2024-07-18",
      imgUrl: "https://example.com/images/news_6.jpg",
      description:
        "NLSIU retains its position as the leading law school in India according to the NIRF rankings.",
      category: "rankings",
    },
    {
      title: "Loyola College Launches Research Initiative",
      date: "2024-06-10",
      imgUrl: "https://example.com/images/news_7.jpg",
      description:
        "A groundbreaking research initiative focusing on sustainable development and environmental science.",
      category: "research",
    },
    {
      title: "ISB Hyderabad Opens Admissions for 2025 Batch",
      date: "2024-05-20",
      imgUrl: "https://example.com/images/news_8.jpg",
      description:
        "Indian School of Business begins the application process for its prestigious management programs.",
      category: "admissions",
    },
    {
      title: "Anna University Hosts National Science Fair",
      date: "2024-04-15",
      imgUrl: "https://example.com/images/news_9.jpg",
      description:
        "An event showcasing innovative projects from students across the country.",
      category: "science",
    },
    {
      title: "IIM Ahmedabad Introduces New Leadership Program",
      date: "2024-03-12",
      imgUrl: "https://example.com/images/news_10.jpg",
      description:
        "The program focuses on nurturing future business leaders with a global perspective.",
      category: "education",
    },
    {
      title: "JNU Organizes International Literature Festival",
      date: "2024-02-28",
      imgUrl: "https://example.com/images/news_11.jpg",
      description:
        "A celebration of literature with renowned authors and literary enthusiasts.",
      category: "college",
    },
    {
      title: "SRM University Expands Engineering Facilities",
      date: "2024-02-10",
      imgUrl: "https://example.com/images/news_12.jpg",
      description:
        "The addition of new labs and research centers aims to enhance the student learning experience.",
      category: "infrastructure",
    },
    {
      title: "BITS Pilani Offers Scholarships for Women in STEM",
      date: "2024-01-25",
      imgUrl: "https://example.com/images/news_13.jpg",
      description:
        "A new scholarship program to encourage female students to pursue STEM careers.",
      category: "scholarships",
    },
    {
      title: "Aligarh Muslim University Hosts Cultural Fest",
      date: "2023-12-10",
      imgUrl: "https://example.com/images/news_14.jpg",
      description: "A vibrant celebration of cultural diversity and heritage.",
      category: "college",
    },
    {
      title: "IIT Delhi Ranked Best Engineering College in India",
      date: "2023-11-30",
      imgUrl: "https://example.com/images/news_15.jpg",
      description:
        "The latest rankings place IIT Delhi at the top among engineering institutions in India.",
      category: "rankings",
    },
    {
      title: "Jadavpur University Achieves NAAC A++ Accreditation",
      date: "2023-10-20",
      imgUrl: "https://example.com/images/news_16.jpg",
      description:
        "The university is recognized for its academic excellence and research contributions.",
      category: "recognition",
    },
    {
      title: "IIM Bangalore Hosts Global Startup Summit",
      date: "2023-09-15",
      imgUrl: "https://example.com/images/news_17.jpg",
      description:
        "A platform for startups to showcase their innovations and connect with investors.",
      category: "entrepreneurship",
    },
    {
      title: "Osmania University Celebrates Centenary Year",
      date: "2023-08-05",
      imgUrl: "https://example.com/images/news_18.jpg",
      description:
        "A series of events and programs to mark 100 years of excellence in education.",
      category: "college",
    },
    {
      title: "Amity University Introduces AI and Data Science Program",
      date: "2023-07-10",
      imgUrl: "https://example.com/images/news_19.jpg",
      description:
        "A cutting-edge program designed to meet the growing demand for AI professionals.",
      category: "education",
    },
    {
      title: "Banaras Hindu University Hosts Yoga Retreat",
      date: "2023-06-15",
      imgUrl: "https://example.com/images/news_20.jpg",
      description:
        "A week-long retreat promoting mental and physical well-being.",
      category: "wellness",
    },
    {
      title: "VIT Vellore Conducts Hackathon 2024",
      date: "2023-05-25",
      imgUrl: "https://example.com/images/news_21.jpg",
      description:
        "An intense 24-hour coding challenge for students to solve real-world problems.",
      category: "technology",
    },
    {
      title: "NIT Trichy Launches Green Campus Initiative",
      date: "2023-04-18",
      imgUrl: "https://example.com/images/news_22.jpg",
      description:
        "A project focusing on sustainability and eco-friendly campus practices.",
      category: "environment",
    },
    {
      title: "JMI Conducts Career Guidance Workshop",
      date: "2023-03-12",
      imgUrl: "https://example.com/images/news_23.jpg",
      description: "Aimed at helping students make informed career choices.",
      category: "guidance",
    },
    {
      title: "Shiv Nadar University Wins International Research Grant",
      date: "2023-02-05",
      imgUrl: "https://example.com/images/news_24.jpg",
      description:
        "The grant supports innovative research in renewable energy.",
      category: "research",
    },
    {
      title: "Presidency University Introduces Online MBA Program",
      date: "2023-01-10",
      imgUrl: "https://example.com/images/news_25.jpg",
      description:
        "A flexible program for working professionals seeking advanced education.",
      category: "education",
    },
    {
      title: "Sastra University Hosts Robotics Championship",
      date: "2022-12-15",
      imgUrl: "https://example.com/images/news_26.jpg",
      description:
        "Students compete to build innovative robots and solve complex tasks.",
      category: "technology",
    },
    {
      title: "Panjab University Collaborates with International Universities",
      date: "2022-11-22",
      imgUrl: "https://example.com/images/news_27.jpg",
      description:
        "New partnerships to facilitate student exchange and collaborative research.",
      category: "collaboration",
    },
    {
      title: "IGNOU Expands Distance Learning Programs",
      date: "2022-10-05",
      imgUrl: "https://example.com/images/news_28.jpg",
      description:
        "New courses added to cater to a broader audience of learners.",
      category: "education",
    },
    {
      title: "University of Hyderabad Develops COVID-19 Vaccine",
      date: "2022-09-15",
      imgUrl: "https://example.com/images/news_29.jpg",
      description: "A breakthrough contribution to public health research.",
      category: "research",
    },
    {
      title: "KIIT Bhubaneswar Hosts National Sports Meet",
      date: "2022-08-25",
      imgUrl: "https://example.com/images/news_30.jpg",
      description:
        "Athletes from across the country gather to compete in various events.",
      category: "sports",
    },
  ];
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

  return (
    <>
      {/* Banner */}
      <div className="h-[200px] md:h-[250px] relative">
        <img
          src="/Banner-img/college-list.png"
          alt=""
          className="w-full h-full object-cover absolute top-0 left-0  "
        />
        <div className="absolute h-full w-full bg-[var(--banner-bg-color)] flex flex-col text-center text-white justify-center items-center">
          <div className=" both-side-padding !container mx-auto   ">
            <h1 className=" text-[27px] font-raleway font-bold">
              All College in India
            </h1>
            <p className="text-sm leading-4 md:mt-3 line-clamp-5 md:line-clamp-none ">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quasi
              neque molestiae dicta nesciunt officia tempore excepturi atque
              aliquam? Porro voluptates provident mollitia nam laborum
              distinctio vel non eaque quisquam. Architecto nisi sapiente,
              facere eius voluptas molestiae dignissimos nam quidem, possimus
              veniam quis maxime at quod illo! Obcaecati ipsum nemo iure tempora
              ullam veniam odit officia nobis eius accusantium tempore,
              explicabo itaque veritatis nostrum ab corporis excepturi
              laudantium esse illo tenetur qui? Ratione, dicta laudantium! Quam
              hic possimus repellat eveniet nemo consequatur, natus ad fugit
              harum explicabo ipsam vel facere reprehenderit voluptatibus
              asperiores nulla pariatur aliquid, nobis non obcaecati ab? At.
            </p>
          </div>
        </div>
      </div>
      <div className="sticky md:hidden top-[75px] z-[1005] bg-white shadow-md">
        <ShortFilter />
      </div>
      <div className="both-side-padding mt-3 !container mx-auto">
        <div className="flex md:gap-5">
          <div className="md:w-[25%]">
            <MajorFilter filterArray={"college"} />
          </div>
          <div className="flex-1">
            <CollegeCardsFilled />
            {/* load more button */}
            <div className="flex justify-center mt-5 my-4">
              <button className="py-2 px-3  whitespace-nowrap text-xs  border border-[var(--active-color)] text-[var(--active-color)] hover:text-white hover:bg-[var(--active-color)] hover:shadow-lg hover:shadow-[var(--active-color)] font-raleway font-semibold rounded-lg transition-all duration-200 ease-in-out capitalize ">
                Load More Colleges
              </button>
            </div>
          </div>
        </div>

        {/* <h2 className="text-lg md:text-xl mt-3 font-raleway font-bold capitalize ">
          <span className=" border-b-2 border-black">College Under 100</span> km
          around your search
        </h2>
        <CollegeCardSlide object={collegeUnderDistance} /> */}
      </div>
      <div className=" mt-5 both-side-padding !container mx-auto">
        <h2 className="text-lg mb-5 font-raleway font-bold">
          <span className="border-b-2 border-black">College</span> Related News
        </h2>
        <News object={collegeNews} />
      </div>
      <div className="both-side-padding mt-3 mb-5 !container mx-auto">
        <div className="flex flex-col md:flex-row gap-8 justify-between">
          <div className="w-full order-2 md:order-none border px-2 py-4 md:px-4 rounded-lg h-full">
            <TrendingCourses object={trendingCollegeDegrees} />
          </div>
          <div className="w-full order-1 border px-2 py-4 md:px-4 rounded-lg h-full">
            <TrendingExams object={trendingExams} />
          </div>
        </div>
      </div>
    </>
  );
};

export default CollegeList;
