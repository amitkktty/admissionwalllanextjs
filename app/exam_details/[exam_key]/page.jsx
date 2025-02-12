import CollegeDetailsNews from "@/components/CollegeDetailsNews";
import DetailsTabs from "@/components/MajorComponents/DetailsTabs";

import MajorVerticalTimeline from "@/components/MajorComponents/MajorVerticalTimeline";
import ExamDetailsTabContent from "../ExamDetailsTabContent";
import MajorTable from "@/components/MajorComponents/MajorTable";
import { FaCheck } from "react-icons/fa";
import CommentForm from "@/components/MajorComponents/CommentForm";
import TrendingCourses from "@/components/TrendingCourses";
import TrendingExams from "@/components/TrendingExams";
import MajorAccordion from "@/components/MajorComponents/MajorAccordion";
import News from "@/components/MajorComponents/News";

const ExamDetails = async ({ params, searchParams }) => {
  const frontend_url = process.env.NEXT_PUBLIC_FRONTEND_URL;
  const server_url = process.env.NEXT_PUBLIC_SERVER_URL;
  const image_url = process.env.NEXT_PUBLIC_IMAGE_URL;

  function addSpacesBetweenWords(text) {
    if (!text) return "";
    if (text === "CourseFee" || text === "HostelCampus")
      return text.replace(/([a-z])([A-Z])/g, "$1 & $2");

    return text.replace(/([a-z])([A-Z])/g, "$1 $2");
  }

  function removeDoubleQuotes(input) {
    if (!input) return "";
    const strInput = String(input);
    if (strInput.includes('"')) return strInput.replace(/"/g, "");
    return strInput;
  }

  const exam_id = parseInt(params.exam_key.split("-")[0]); // Extract the dynamic route parameter
  const active = addSpacesBetweenWords(searchParams.active);

  async function fetchExamData(key) {
    if (!key) {
      console.error("Invalid key: key is undefined or null.");
      return null;
    }
    const fullUrl = `https://admissioninnepal.in/api/fetch-data-by-column?key=12321&table_name=tbl_exam&condition=id,${key}`;

    try {
      const response = await fetch(fullUrl, { method: "GET" });
      if (!response.ok) {
        console.error(
          `Failed to fetch college data. Status: ${response.status}`
        );
        throw new Error("Failed to fetch college data");
      }

      const {data} = await response.json();
      return data[0];
    } catch (error) {
      console.error("Error fetching data:", error.message);
      return null;
    }
  }
  const examData = await fetchExamData(exam_id);


  const examDetailsTabs = [
    "Overview",
    "Eligibility",
    "Syllabus",
    "Exam Pattern",
    "Previous Year Papers",
    "Important Date",
  ];
  const steps = [
    {
      title: "Registration",
      description:
        "Begin by creating an account using your email ID and setting up a secure password. This account will be used to track your application status and communicate important updates.",
    },
    {
      title: "Personal Details",
      description:
        "Fill out your personal details, including your full name, date of birth, contact number, and address. Ensure the information is accurate as it will be used for official correspondence.",
    },
    {
      title: "Educational Background",
      description:
        "List your academic qualifications, including schools attended, grades achieved, and any relevant certifications. This information will help determine your eligibility for the application.",
    },
    {
      title: "Upload Documents",
      description:
        "Upload scanned copies of all required documents, such as identification proof, educational certificates, and passport-sized photographs. Ensure the files meet the specified format and size requirements.",
    },
    {
      title: "Payment",
      description:
        "Complete the payment for the application fee using secure online payment methods such as credit card, debit card, or net banking. A receipt will be provided upon successful payment.",
    },
    {
      title: "Review and Submit",
      description:
        "Review all the details you have entered to ensure there are no errors. After confirmation, submit your application for processing. Note that edits might not be possible after submission.",
    },
    {
      title: "Confirmation",
      description:
        "Once submitted, you will receive a confirmation email with your application number. Use this number to track your application status and any future updates.",
    },
  ];

  const examNews = [
    {
      img: "https://example.com/exam1.jpg",
      title: "Mathematics Semester Exam Scheduled",
      date: "20 January 2025",
      time: "10:00 AM",
    },
    {
      img: "https://example.com/exam2.jpg",
      title: "Physics Lab Practical Exams Announced",
      date: "22 January 2025",
      time: "1:00 PM",
    },
    {
      img: "https://example.com/exam3.jpg",
      title: "Chemistry Viva to be Held Next Week",
      date: "25 January 2025",
      time: "11:00 AM",
    },
    {
      img: "https://example.com/exam4.jpg",
      title: "Mid-Semester Exams Start from 30th January",
      date: "30 January 2025",
      time: "9:00 AM",
    },
    {
      img: "https://example.com/exam5.jpg",
      title: "English Language Exam Rescheduled",
      date: "05 February 2025",
      time: "2:00 PM",
    },
    {
      img: "https://example.com/exam6.jpg",
      title: "Final Year Project Evaluations Begin",
      date: "10 February 2025",
      time: "12:00 PM",
    },
    {
      img: "https://example.com/exam7.jpg",
      title: "Computer Science Department Exams Scheduled",
      date: "15 February 2025",
      time: "3:30 PM",
    },
    {
      img: "https://example.com/exam8.jpg",
      title: "Electrical Engineering Practical Exam Dates Announced",
      date: "20 February 2025",
      time: "4:00 PM",
    },
  ];

  
  const jeeMainFeeData = {
    heading: "Category Wise JEE Main Fee 2024",
    description:
      "Details of the JEE Main application fee structure for 2024, categorized by paper type, candidate category, and exam center location.",
    columns: [
      "JEE Main 2024 Papers",
      "Category",
      "India (Boys)",
      "India (Girls)",
      "Outside India (Boys)",
      "Outside India (Girls)",
    ],
    rows: [
      {
        "jee main 2024 papers": "Paper 1 (B.E./B.Tech)",
        category: "General/Unreserved (UR)",
        "india (boys)": "₹1000",
        "india (girls)": "₹800",
        "outside india (boys)": "₹3000",
        "outside india (girls)": "₹3000",
      },
      {
        "jee main 2024 papers": "Paper 1 (B.E./B.Tech)",
        category: "General-EWS/OBC-NCL",
        "india (boys)": "₹1000",
        "india (girls)": "₹800",
        "outside india (boys)": "₹3000",
        "outside india (girls)": "₹3000",
      },
      {
        "jee main 2024 papers": "Paper 1 (B.E./B.Tech)",
        category: "SC/ST/PwD",
        "india (boys)": "₹500",
        "india (girls)": "₹500",
        "outside india (boys)": "₹3000",
        "outside india (girls)": "₹3000",
      },
      {
        "jee main 2024 papers": "Paper 2A (B.Arch)",
        category: "General/Unreserved (UR)",
        "india (boys)": "₹2000",
        "india (girls)": "₹1600",
        "outside india (boys)": "₹4000",
        "outside india (girls)": "₹4000",
      },
      {
        "jee main 2024 papers": "Paper 2B (B.Planning)",
        category: "General-EWS/OBC-NCL",
        "india (boys)": "₹2000",
        "india (girls)": "₹1600",
        "outside india (boys)": "₹4000",
        "outside india (girls)": "₹4000",
      },
      {
        "jee main 2024 papers": "Both Paper 1 & Paper 2",
        category: "SC/ST/PwD",
        "india (boys)": "₹1000",
        "india (girls)": "₹1000",
        "outside india (boys)": "₹5000",
        "outside india (girls)": "₹5000",
      },
    ],
  };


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
  

  return (
    <>
      <div className="bg-[var(--active-color)] ">
        <div className=" both-side-padding !container mx-auto ">
          <div className="flex flex-col py-7 md:flex-row md:justify-between h-full items-center text-white gap-3">
            <div className="md:w-[80%]">
              <h1 className="md:text-xl text-[20px] font-raleway font-bold">
                {examData.exam_title} {`[${examData.exam_name}]`}
              </h1>
            </div>
            <button className="text-sm font-semibold py-2 px-3 rounded-md bg-white text-[var(--active-color)] transition-all duration-200 ease-in-out mt-3 hover:shadow-md hover:shadow-white ">
              Any CTA Option
            </button>
          </div>
        </div>
      </div>
      <DetailsTabs object={examDetailsTabs} active={active} />
      <div className=" both-side-padding overflow-visible !container mx-auto gap-5 flex flex-col md:flex-row mt-3 ">
        <div className=" md:flex-1 md:max-w-[72%] pb-6  rounded-lg bg-white">
          <ExamDetailsTabContent
          //  examData={examData} 
           />
        </div>
        <div className=" md:w-[35%] lg:w-[28%] md:h-full md:max-h-[calc(100vh-125px)] md:overflow-hidden md:overflow-y-auto md:sticky md:top-[125px] md:z-10">
          <div className=" py-3 rounded-lg bg-[var(--college-card-bg-color)]">
            <h3 className="text-lg font-raleway font-bold px-2">
              Similar exams
            </h3>
            <CollegeDetailsNews object={examNews} />
          </div>
        </div>
      </div>
      <div className="bg-[var(--active-color)] my-3">
        <div className=" both-side-padding !container mx-auto ">
          <div className="flex flex-col py-5 md:flex-row md:justify-between h-full items-center text-white gap-3">
            <div className="md:w-[80%]">
              <h1 className="md:text-xl text-[20px] font-raleway font-bold">
                Start Free Mock Test Now
              </h1>
              <p className="text-sm text-[var(--muted-color)]">
                Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                Accusantium nemo a, et mollitia vero consequatur.
              </p>
            </div>
            <button className="text-sm font-semibold py-2 px-3 rounded-md bg-white text-[var(--active-color)] transition-all duration-200 ease-in-out mt-3 hover:shadow-md hover:shadow-white ">
              Any CTA Option
            </button>
          </div>
        </div>
      </div>
      <div className=" both-side-padding !container mx-auto  ">
        <div className="py-3 px-2 my-3 rounded-lg bg-[var(--college-card-bg-color)]">
          <h1 className="md:text-xl text-[20px] font-raleway font-bold">
            JEE Main Application Form 2024
          </h1>
          <p className="text-sm mb-5 text-[var(--muted-color)]">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Alias
            aliquam aut voluptatum maxime sapiente mollitia, veniam rerum
            numquam nisi ea, obcaecati placeat corrupti perspiciatis inventore.
            Esse atque est ab assumenda illo a distinctio modi provident minus
            deserunt cumque possimus blanditiis quos optio, voluptate aliquid
            delectus corrupti sapiente amet quo magni.
          </p>

          <MajorVerticalTimeline object={steps} />
          <MajorTable tableData={jeeMainFeeData}  />
        </div>
        <div className="py-3 px-2 my-3 rounded-lg bg-[var(--college-card-bg-color)]">
          <h1 className="text-lg font-raleway font-semibold">
            JEE Main Answer Key 2024
          </h1>
          <p className="text-sm mb-5 text-[var(--muted-color)]">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Alias
            aliquam aut voluptatum maxime sapiente mollitia, veniam rerum
            numquam nisi ea, obcaecati placeat corrupti perspiciatis inventore.
            Esse
          </p>
          <h1 className="text-lg font-raleway font-semibold">Quick Links:-</h1>
          <div className="flex justify-between">
            <ul className="pl-3 mt-1">
              <li className="flex gap-2 my-2 text-sm cursor-pointer underline items-center">
                <FaCheck className="size-5 rounded-full bg-[var(--light-color)] text-[var(--active-color)] p-1" />{" "}
                <span>Lorem ipsum dolor sit amet.</span>
              </li>
              <li className="flex gap-2 my-2 text-sm cursor-pointer underline items-center">
                <FaCheck className="size-5 rounded-full bg-[var(--light-color)] text-[var(--active-color)] p-1" />{" "}
                <span>Lorem ipsum dolor sit amet.</span>
              </li>
              <li className="flex gap-2 my-2 text-sm cursor-pointer underline items-center">
                <FaCheck className="size-5 rounded-full bg-[var(--light-color)] text-[var(--active-color)] p-1" />{" "}
                <span>Lorem ipsum dolor sit amet.</span>
              </li>
              <li className="flex gap-2 my-2 text-sm cursor-pointer underline items-center">
                <FaCheck className="size-5 rounded-full bg-[var(--light-color)] text-[var(--active-color)] p-1" />{" "}
                <span>Lorem ipsum dolor sit amet.</span>
              </li>
              <li className="flex gap-2 my-2 text-sm cursor-pointer underline items-center">
                <FaCheck className="size-5 rounded-full bg-[var(--light-color)] text-[var(--active-color)] p-1" />{" "}
                <span>Lorem ipsum dolor sit amet.</span>
              </li>
            </ul>
            <img
              src="/Others/answer-key-r.png"
              className=" object-contain h-[80%] hidden md:block mr-3"
              alt=""
            />
          </div>
        </div>
        <div className="py-3 px-2 my-3 rounded-lg bg-[var(--college-card-bg-color)]">
          <h1 className="text-lg font-raleway font-semibold">
            JEE Main Merit List 2024
          </h1>
          <p className="text-sm mb-5 text-[var(--muted-color)]">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Alias
            aliquam aut voluptatum maxime sapiente mollitia, veniam rerum
            numquam nisi ea, obcaecati placeat corrupti perspiciatis inventore.
            Esse
          </p>
        </div>
        <div className="py-3 px-2 my-3 rounded-lg bg-[var(--college-card-bg-color)]">
          <h1 className="text-lg font-raleway font-semibold">
            JEE Main Counselling 2024
          </h1>
          <p className="text-sm mb-5 text-[var(--muted-color)]">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Alias
            aliquam aut voluptatum maxime sapiente mollitia, veniam rerum
            numquam nisi ea, obcaecati placeat corrupti perspiciatis inventore.
            Esse
          </p>
        </div>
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
      </div>
      <div className="bg-[var(--ask-question-bg-color)] relative py-1 my-3">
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
     
      <div className="both-side-padding mt-3 mb-5 !container mx-auto">
      <CommentForm />
        <div className="flex my-5 flex-col md:flex-row gap-8 justify-between">
          <div className="w-full order-2 md:order-none border px-2 py-4 md:px-4 rounded-lg h-full">
            <TrendingCourses object={trendingCollegeDegrees} />
          </div>
          <div className="w-full order-1 border px-2 py-4 md:px-4 rounded-lg h-full">
            <TrendingExams object={trendingExams} />
          </div>
        </div>
        <h2 className="text-lg mb-5 font-raleway font-bold">
          <span className="border-b-2 border-black">College</span> Related News
        </h2>
        <News object={collegeNews} />
        <div className="py-3 mt-5 px-2 rounded-lg bg-[var(--college-card-bg-color)]">
          <h2 className="text-lg mb-5 font-raleway font-bold">
            <span className="border-b-2 border-black">FaQ&apos;S</span> About
            Exams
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

export default ExamDetails;
