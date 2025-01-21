import CourseListingCard from "@/components/CourseListingCard";
import CollegeCardSlide from "@/components/MajorComponents/CollegeCardSlide";
import CommentForm from "@/components/MajorComponents/CommentForm";
import MajorAccordion from "@/components/MajorComponents/MajorAccordion";
import MajorFilter from "@/components/MajorComponents/MajorFilter";
import News from "@/components/MajorComponents/News";
import ShortFilter from "@/components/MajorComponents/ShortFilter";
import TrendingCourses from "@/components/TrendingCourses";
import TrendingExams from "@/components/TrendingExams";

const page = () => {
  const recommendedColleges = [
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
      name: "Indian Institute of Technology (IIT) Delhi",
      logoUrl: "https://example.com/iit-delhi-logo.svg",
      rating: 9.6,
      popularCourse: "B.Tech in Computer Science",
      courseFee: 200000,
      reviewCount: 12000,
      location: "New Delhi, Delhi",
      approvedBy: "UGC, AICTE",
      establishedIn: 1961,
      collegeImg: "https://example.com/iit-delhi-campus.jpg",
      description:
        "A premier institute known for its academic excellence in engineering and technology.",
    },
    {
      name: "XLRI - Xavier School of Management",
      logoUrl: "https://example.com/xlri-logo.svg",
      rating: 9.5,
      popularCourse: "PGDM in Business Management",
      courseFee: 2500000,
      reviewCount: 8000,
      location: "Jamshedpur, Jharkhand",
      approvedBy: "AICTE",
      establishedIn: 1949,
      collegeImg: "https://example.com/xlri-campus.jpg",
      description:
        "One of India's oldest and most prestigious business schools focused on leadership and management.",
    },
    {
      name: "National Institute of Technology (NIT) Trichy",
      logoUrl: "https://example.com/nit-trichy-logo.svg",
      rating: 9.3,
      popularCourse: "B.Tech in Mechanical Engineering",
      courseFee: 150000,
      reviewCount: 10000,
      location: "Tiruchirappalli, Tamil Nadu",
      approvedBy: "UGC, AICTE",
      establishedIn: 1964,
      collegeImg: "https://example.com/nit-trichy-campus.jpg",
      description:
        "A leading institute offering a range of engineering programs with a focus on innovation and research.",
    },
    {
      name: "Symbiosis Institute of Business Management (SIBM)",
      logoUrl: "https://example.com/sibm-logo.svg",
      rating: 9.2,
      popularCourse: "MBA in Marketing",
      courseFee: 1800000,
      reviewCount: 6000,
      location: "Pune, Maharashtra",
      approvedBy: "UGC, AICTE",
      establishedIn: 1978,
      collegeImg: "https://example.com/sibm-campus.jpg",
      description:
        "A top-ranked business school known for its industry-focused management programs.",
    },
    {
      name: "Christ University",
      logoUrl: "https://example.com/christ-university-logo.svg",
      rating: 9.1,
      popularCourse: "BBA",
      courseFee: 150000,
      reviewCount: 8500,
      location: "Bangalore, Karnataka",
      approvedBy: "UGC",
      establishedIn: 1969,
      collegeImg: "https://example.com/christ-campus.jpg",
      description:
        "A renowned university offering diverse programs with a focus on holistic education.",
    },
    {
      name: "Amity University",
      logoUrl: "https://example.com/amity-logo.svg",
      rating: 8.9,
      popularCourse: "MBA in HR",
      courseFee: 1700000,
      reviewCount: 7000,
      location: "Noida, Uttar Pradesh",
      approvedBy: "UGC, NAAC",
      establishedIn: 2005,
      collegeImg: "https://example.com/amity-campus.jpg",
      description:
        "A modern university providing a global perspective with strong academic frameworks.",
    },
    {
      name: "Vellore Institute of Technology (VIT)",
      logoUrl: "https://example.com/vit-logo.svg",
      rating: 9.0,
      popularCourse: "B.Tech in Biotechnology",
      courseFee: 180000,
      reviewCount: 11000,
      location: "Vellore, Tamil Nadu",
      approvedBy: "UGC, AICTE",
      establishedIn: 1984,
      collegeImg: "https://example.com/vit-campus.jpg",
      description:
        "A top engineering institute fostering innovation and technical skills.",
    },
    {
      name: "Narsee Monjee Institute of Management Studies (NMIMS)",
      logoUrl: "https://example.com/nmims-logo.svg",
      rating: 9.2,
      popularCourse: "MBA in Finance",
      courseFee: 2000000,
      reviewCount: 8000,
      location: "Mumbai, Maharashtra",
      approvedBy: "UGC",
      establishedIn: 1981,
      collegeImg: "https://example.com/nmims-campus.jpg",
      description:
        "A leading institute for management and technology education in India.",
    },
    {
      name: "Manipal Academy of Higher Education (MAHE)",
      logoUrl: "https://example.com/manipal-logo.svg",
      rating: 9.0,
      popularCourse: "B.Pharm",
      courseFee: 250000,
      reviewCount: 9500,
      location: "Manipal, Karnataka",
      approvedBy: "UGC",
      establishedIn: 1953,
      collegeImg: "https://example.com/manipal-campus.jpg",
      description:
        "A prestigious university offering a variety of courses in health sciences and engineering.",
    },
  ];
  const faQ = [
    {
      title: "What is the duration of the B.Tech program?",
      description:
        "The B.Tech program is typically designed to span 4 years, which are divided into 8 semesters. Each semester includes a balanced combination of theoretical coursework, practical lab sessions, and project-based assignments. In addition, most B.Tech programs incorporate internships or industry exposure in the later stages of the program, allowing students to apply their learning in real-world scenarios. The program structure ensures that students receive a well-rounded education with opportunities to build both technical and soft skills.",
    },
    {
      title: "What specializations are available in B.Tech?",
      description:
        "The B.Tech program offers a wide range of specializations to cater to diverse interests and career goals. Popular specializations include Computer Science Engineering, Mechanical Engineering, Electrical Engineering, Civil Engineering, Electronics and Communication Engineering, and Information Technology. Each specialization focuses on specific industry needs, ensuring that graduates have the necessary expertise to succeed in their chosen field. Some institutions also offer niche specializations such as Artificial Intelligence, Robotics, Data Science, and Biotechnology to align with emerging trends in technology.",
    },
    {
      title: "What are the eligibility criteria for admission?",
      description:
        "To be eligible for admission to a B.Tech program, candidates must have completed their 12th standard with a focus on core subjects such as Physics, Chemistry, and Mathematics. A minimum percentage or grade, often around 50% to 60%, is required, although this can vary depending on the institution and entrance exam. Most institutes also require candidates to clear a national, state, or institutional-level entrance exam, such as JEE Main, JEE Advanced, or other equivalent exams. Additionally, some institutions may have specific reservation policies for different categories of students.",
    },
    {
      title: "How is the B.Tech program structured?",
      description:
        "The B.Tech program is structured to provide students with a solid foundation in engineering principles while also offering flexibility to specialize in various areas. The program typically starts with foundational courses in mathematics, physics, chemistry, and basic engineering concepts. As students progress, they delve into more advanced subjects related to their chosen specialization. The curriculum includes lectures, tutorials, hands-on lab work, and group projects to foster teamwork and practical problem-solving skills. In the final year, students often work on capstone projects or thesis work, which are integral to their learning and often involve collaborations with industry partners.",
    },
    {
      title: "What is the scope after completing a B.Tech?",
      description:
        "Upon completing a B.Tech degree, students have multiple career paths to explore. Many graduates opt to enter the workforce in industries such as software development, manufacturing, infrastructure, telecommunications, and research and development. Popular job roles include software engineer, hardware engineer, civil engineer, and mechanical designer. Alternatively, graduates may choose to further their studies by pursuing a Master's degree (M.Tech), which offers deeper knowledge and can lead to higher-level positions. For those interested in management, an MBA could also be a viable option. The technical skills gained during B.Tech open doors to international opportunities in global tech companies and startups.",
    },
    {
      title: "Is there any provision for scholarships?",
      description:
        "Yes, many B.Tech institutions offer scholarships to support students financially. These scholarships can be based on merit, financial need, or performance in entrance exams. For instance, top-performing students may receive merit-based scholarships, while government schemes offer financial aid to students from economically weaker sections. Private organizations and industries also sponsor scholarships for students excelling in certain engineering domains. Some institutions may also offer fee waivers or discounts for students from underrepresented or marginalized communities. Students should explore all available scholarship options and apply early to benefit from these opportunities.",
    },
    {
      title: "What entrance exams are required for admission?",
      description:
        "Admission to B.Tech programs typically requires students to clear an entrance exam. The most widely recognized exam is the Joint Entrance Examination (JEE), which is conducted in two parts: JEE Main and JEE Advanced. JEE Main is used for admission to most engineering colleges, while JEE Advanced is required for admission to the prestigious IITs (Indian Institutes of Technology). In addition to JEE, many states conduct their own entrance exams, such as BITSAT, VITEEE, and SRMJEEE, for admission to local universities. Some institutions also have their own admission exams or may offer direct admissions based on 12th-grade marks or prior academic performance.",
    },
    {
      title: "Are there any internships during the B.Tech program?",
      description:
        "Yes, internships are an integral part of most B.Tech programs. These internships typically take place during the summer or winter breaks and provide students with the opportunity to gain hands-on experience in the industry. Internships allow students to apply their academic knowledge to real-world problems, giving them practical insights into the workings of the engineering and technology sectors. Students often work with industry professionals, which can help them develop important professional skills such as communication, project management, and problem-solving. Successful internships may also lead to job offers from the host company or help students build valuable connections for future employment.",
    },
    {
      title: "What kind of job opportunities are available after B.Tech?",
      description:
        "Graduates of the B.Tech program are highly sought after by employers across a variety of industries. Common job roles include software developer, systems engineer, civil engineer, mechanical engineer, electrical engineer, data analyst, and project manager. Many students find employment in tech companies, manufacturing firms, research labs, construction companies, and telecom sectors. Additionally, B.Tech graduates have the option to work in emerging fields like Artificial Intelligence, Machine Learning, Cybersecurity, and Robotics. The growing demand for skilled engineers in both traditional and cutting-edge industries ensures a steady supply of job opportunities for B.Tech graduates.",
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
      <div className="sticky md:hidden top-[75px] z-[1005] bg-white shadow-md">
        <ShortFilter />
      </div>
      <div className="both-side-padding mt-3 !container mx-auto">
        <div className="flex md:gap-5">
          <div className="md:w-[25%] ">
            <MajorFilter filterArray={"college"} />
          </div>
          <div className="flex-1">
            <h1 className=" text-lg md:text-xl mb-6 font-bold  font-raleway text-[var(--active-color)]">
              We Found Total 893 Courses in India
            </h1>

            <CourseListingCard />
            <CourseListingCard />
            {/* load more button */}
            <div className="flex justify-center mt-5 my-4">
              <button className="py-2 px-3  whitespace-nowrap text-xs  border border-[var(--active-color)] text-[var(--active-color)] hover:text-white hover:bg-[var(--active-color)] hover:shadow-lg hover:shadow-[var(--active-color)] font-raleway font-semibold rounded-lg transition-all duration-200 ease-in-out capitalize ">
                Load More Courses
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[var(--ask-question-bg-color)] relative py-1 mt-4">
        <div className="both-side-padding py-10 md:pt-5 md:py-0 !container mx-auto flex justify-between items-center">
          <div>
            <p className="text-[var(--active-color)] text-sm">
              Ask us and get personalized response free of cost.
            </p>
            <p className="text-md font-bold ">
              Still have questions about B Tech?
            </p>
            <button className=" mt-3 whitespace-nowrap bg-[var(--h-bg-color)] text-white py-3 px-5 hover:shadow-lg hover:shadow-[var(--active-color)] rounded-lg font-raleway font-semibold text-xs  border-[1px] border-white transition-all duration-200 ease-in ">
              Ask a Question
            </button>
          </div>
          <div className=" hidden md:block relative">
            <img
              src="/course-page/question-r.png"
              alt="question"
              className="h-[250px] -mb-[22px] object-contain"
            />
            <img
              src="/course-page/question-b.png"
              alt=""
              className=" absolute w-full h-[200px] -bottom-1 right-[150%]"
            />
          </div>
        </div>
        <img
          src="/course-page/Blob-l.png"
          alt=""
          className=" absolute top-3 h-[250px]"
        />
      </div>
      {/* <div className="both-side-padding !container mx-auto">
        <h2 className="text-lg md:text-xl mt-3 font-raleway font-bold capitalize ">
          <span className=" border-b-2 border-black">Recomended</span> Colleges
        </h2>
        <CollegeCardSlide object={recommendedColleges} />
      </div> */}

      <div className=" mt-5 both-side-padding !container mx-auto">
        <h2 className="text-lg mb-5 font-raleway font-bold">
          <span className="border-b-2 border-black">College</span> Related News
        </h2>
        <News object={collegeNews} />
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
          <div className="w-full order-2 md:order-none border px-2 py-4 md:px-4 rounded-lg h-full">
            <TrendingCourses object={trendingCollegeDegrees} />
          </div>
          <div className="w-full order-1 border px-2 py-4 md:px-4 rounded-lg h-full">
            <TrendingExams object={trendingExams} />
          </div>
        </div>
        <CommentForm />
      </div>
      <div className="both-side-padding mb-5 !container mx-auto">
        <div className="py-3 mt-5 px-2 rounded-lg bg-[var(--college-card-bg-color)]">
          <h2 className="text-lg mb-5 font-raleway font-bold">
            <span className="border-b-2 border-black">FaQ&apos;S</span> About
            Courses
          </h2>
          <MajorAccordion object={faQ} />
          <p className="text-center font-raleway mt-4 text-sm font-semibold text-[var(--muted-color)]">
            Did you get your answer?
            <span className="text-[var(--active-color)] cursor-pointer hover:border-b-2 border-[var(--active-color)] ">
              Know More
            </span>
          </p>
        </div>
      </div>
    </>
  );
};

export default page;
