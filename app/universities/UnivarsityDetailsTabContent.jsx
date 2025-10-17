'use client';
import dynamic from 'next/dynamic';

// Dynamically import components
const CollegeFeaturesCard = dynamic(() => import("@/components/CollegeFeaturesCard"));
const CollegeReviews = dynamic(() => import("@/components/CollegeReviews"));
const RenderPagination = dynamic(() => import("@/components/CombinedDetails/RenderPagination"));
const Confused = dynamic(() => import("@/components/Confused"));
const CourseCard = dynamic(() => import("@/components/CourseCard"));
const ImageGallery = dynamic(() => import("@/components/ImageGallery"));
const ListMap = dynamic(() => import("@/components/ListMap"));
const CommentForm = dynamic(() => import("@/components/MajorComponents/CommentForm"));
const MajorAccordion = dynamic(() => import("@/components/MajorComponents/MajorAccordion"));
const MajorTable = dynamic(() => import("@/components/MajorComponents/MajorTable"));
const MajorTimeLine = dynamic(() => import("@/components/MajorComponents/MajorTimeLine"));
const PopularCollegeCard = dynamic(() => import("@/components/PopularCollegeCard"));

// Regular imports for other modules
import { Progress } from "@/components/ui/progress";
import useAppStore from "@/Store/useAppStore";
import { FaLongArrowAltRight, FaStar } from "react-icons/fa";
import { MdKeyboardArrowRight } from "react-icons/md";
import ReactPlayer from "react-player";

const UnivarsityDetailsTabContent = () => {
  const { tabActiveTab } = useAppStore();
  const universityOverview = {
    heading: "University Overview : 2024",
    description:
      "An in-depth look at the university's key offerings and strengths, designed to help students and stakeholders understand its core aspects.",
    columns: ["Category", "Details"],
    rows: [
      {
        category: "Established",
        details: "1969",
      },
      {
        category: "University Type",
        details: "Central University",
      },
      {
        category: "Courses Offered",
        details: "Undergraduate, Postgraduate, Doctoral Programs",
      },
      {
        category: "Campus Facilities",
        details: "Smart Classrooms, Central Library, Sports Complex, Hostels",
      },
      {
        category: "Location",
        details:
          "Located in New Delhi, easily accessible by metro and public transport",
      },
      {
        category: "Research Output",
        details:
          "High-impact publications, funded projects, and collaborations",
      },
      {
        category: "Student Strength",
        details: "Over 12,000 students across various disciplines",
      },
      {
        category: "Faculty",
        details:
          "Over 500 highly qualified professors, including many Ph.D. holders",
      },
      {
        category: "Global Collaborations",
        details: "MoUs with 50+ international universities",
      },
      {
        category: "Accreditations",
        details: "NAAC A+, UGC recognized",
      },
      {
        category: "Scholarships",
        details: "Merit-based, Need-based, and Government-funded scholarships",
      },
      {
        category: "Placement",
        details: "Highest: 60 LPA, Average: 12 LPA",
      },
      {
        category: "Alumni Network",
        details:
          "Strong global alumni network with successful leaders in various fields",
      },
      {
        category: "Cultural Diversity",
        details:
          "Students from over 25 states and international representation",
      },
    ],
  };
  const admissionDates2025 = {
    heading: "Admission 2025 Important Dates",
    description:
      "Key dates for the admission process in 2025. Make sure to mark your calendar to avoid missing any deadlines.",
    columns: ["Event", "Date", "Details"],
    rows: [
      {
        event: "Application Form Release",
        date: "15 February 2025",
        details: "Online applications available on the official website.",
      },
      {
        event: "Last Date to Submit Application",
        date: "31 March 2025",
        details: "Ensure all documents are uploaded before the deadline.",
      },
      {
        event: "Admit Card Release",
        date: "15 April 2025",
        details: "Admit cards will be available for download.",
      },
      {
        event: "Entrance Exam Date",
        date: "30 April 2025",
        details: "Entrance test to be conducted in multiple centers.",
      },
      {
        event: "Result Announcement",
        date: "20 May 2025",
        details: "Results will be declared on the official website.",
      },
      {
        event: "Counseling Registration Starts",
        date: "01 June 2025",
        details: "Online registration for counseling begins.",
      },
      {
        event: "First Round of Seat Allotment",
        date: "15 June 2025",
        details: "Results for the first round of seat allotment.",
      },
      {
        event: "Last Date for Fee Payment (Round 1)",
        date: "20 June 2025",
        details: "Pay the admission fees to confirm your seat.",
      },
      {
        event: "Second Round of Seat Allotment",
        date: "30 June 2025",
        details: "Results for the second round of seat allotment.",
      },
      {
        event: "Commencement of Classes",
        date: "15 July 2025",
        details: "The academic session begins for new students.",
      },
    ],
  };
  const courseCardDetails = [
    {
      name: "B.Tech",
      noOfCourse: 10,
      placementPercentage: 85,
      rank: 1,
      entranceExam: "JEE Main / JEE Advanced",
      specialization: [
        "Computer Science Engineering",
        "Mechanical Engineering",
        "Electrical Engineering",
        "Civil Engineering",
        "Electronics and Communication",
      ],
      fee: 150000,
      seats: 300,
      rating: 5,
      review: 950,
    },
    {
      name: "BCA",
      noOfCourse: 5,
      placementPercentage: 75,
      rank: 2,
      entranceExam: "College Entrance Exam / Direct Admission",
      specialization: [
        "Software Development",
        "Web Development",
        "Network Administration",
      ],
      fee: 60000,
      seats: 120,
      rating: 4,
      review: 800,
    },
    {
      name: "MBA",
      noOfCourse: 8,
      placementPercentage: 90,
      rank: 1,
      entranceExam: "CAT / MAT / GMAT",
      specialization: [
        "Marketing",
        "Finance",
        "Human Resources",
        "Operations",
        "Entrepreneurship",
      ],
      fee: 200000,
      seats: 180,
      rating: 5,
      review: 1000,
    },
    {
      name: "BBA",
      noOfCourse: 3,
      placementPercentage: 70,
      rank: 3,
      entranceExam: "College Entrance Exam",
      specialization: ["Marketing", "Finance", "Entrepreneurship"],
      fee: 80000,
      seats: 150,
      rating: 4,
      review: 700,
    },
    {
      name: "M.Tech",
      noOfCourse: 6,
      placementPercentage: 88,
      rank: 2,
      entranceExam: "GATE",
      specialization: [
        "Software Engineering",
        "Structural Engineering",
        "Data Science",
      ],
      fee: 180000,
      seats: 100,
      rating: 5,
      review: 950,
    },
    {
      name: "B.Des",
      noOfCourse: 4,
      placementPercentage: 80,
      rank: 5,
      entranceExam: "NID / UCEED",
      specialization: ["Industrial Design", "Graphic Design", "Fashion Design"],
      fee: 100000,
      seats: 100,
      rating: 4,
      review: 600,
    },
    {
      name: "B.Pharm",
      noOfCourse: 3,
      placementPercentage: 78,
      rank: 4,
      entranceExam: "GPAT / State Pharmacy Entrance",
      specialization: [
        "Pharmacology",
        "Pharmaceutical Chemistry",
        "Pharmacognosy",
      ],
      fee: 75000,
      seats: 150,
      rating: 4,
      review: 550,
    },
    {
      name: "BA (Hons.) English",
      noOfCourse: 2,
      placementPercentage: 60,
      rank: 6,
      entranceExam: "College Entrance Exam",
      specialization: ["Literature", "Linguistics"],
      fee: 40000,
      seats: 200,
      rating: 3,
      review: 300,
    },
    {
      name: "B.Sc. Computer Science",
      noOfCourse: 3,
      placementPercentage: 77,
      rank: 7,
      entranceExam: "College Entrance Exam",
      specialization: ["Software Development", "Networking", "Data Analytics"],
      fee: 50000,
      seats: 120,
      rating: 4,
      review: 600,
    },
    {
      name: "B.Com",
      noOfCourse: 4,
      placementPercentage: 65,
      rank: 8,
      entranceExam: "College Entrance Exam",
      specialization: ["General", "Accounting", "Taxation"],
      fee: 30000,
      seats: 250,
      rating: 3,
      review: 350,
    },
    {
      name: "BHM (Bachelor of Hotel Management)",
      noOfCourse: 2,
      placementPercentage: 82,
      rank: 9,
      entranceExam: "NCHM JEE",
      specialization: ["Hospitality Management", "Culinary Arts"],
      fee: 120000,
      seats: 100,
      rating: 4,
      review: 700,
    },
    {
      name: "B.Sc. Agriculture",
      noOfCourse: 5,
      placementPercentage: 70,
      rank: 10,
      entranceExam: "ICAR / State Entrance Exam",
      specialization: ["Agronomy", "Horticulture", "Plant Pathology"],
      fee: 50000,
      seats: 150,
      rating: 4,
      review: 500,
    },
    {
      name: "B.Arch",
      noOfCourse: 4,
      placementPercentage: 80,
      rank: 11,
      entranceExam: "NATA / JEE Main Paper 2",
      specialization: ["Architecture", "Urban Planning"],
      fee: 150000,
      seats: 80,
      rating: 5,
      review: 850,
    },
    {
      name: "B.El.Ed (Bachelor of Elementary Education)",
      noOfCourse: 3,
      placementPercentage: 75,
      rank: 12,
      entranceExam: "College Entrance Exam",
      specialization: ["Elementary Education", "Child Development"],
      fee: 60000,
      seats: 100,
      rating: 4,
      review: 450,
    },
    {
      name: "LLB",
      noOfCourse: 3,
      placementPercentage: 85,
      rank: 13,
      entranceExam: "CLAT / LSAT",
      specialization: ["Corporate Law", "Criminal Law", "Civil Law"],
      fee: 70000,
      seats: 120,
      rating: 4,
      review: 550,
    },
    {
      name: "B.Sc. Nursing",
      noOfCourse: 4,
      placementPercentage: 90,
      rank: 14,
      entranceExam: "AIIMS Nursing Entrance Exam",
      specialization: [
        "General Nursing",
        "Pediatric Nursing",
        "Mental Health Nursing",
      ],
      fee: 80000,
      seats: 150,
      rating: 5,
      review: 900,
    },
    {
      name: "B.Ed (Bachelor of Education)",
      noOfCourse: 2,
      placementPercentage: 85,
      rank: 15,
      entranceExam: "State Education Entrance Exam",
      specialization: ["General Education", "Special Education"],
      fee: 50000,
      seats: 100,
      rating: 4,
      review: 650,
    },
  ];
  const collegeComparison = {
    heading: "College Comparison 2025",
    description:
      "A comparative analysis of top colleges based on ranking and average fee per year to assist students in making an informed choice.",
    columns: ["Name", "Ranking", "Average Fee/Year"],
    rows: [
      {
        name: "Indian Institute of Technology, Bombay (IIT Bombay)",
        ranking: "1",
        "average fee/year": "₹2,50,000",
      },
      {
        name: "Indian Institute of Technology, Delhi (IIT Delhi)",
        ranking: "2",
        "average fee/year": "₹2,40,000",
      },
      {
        name: "Indian Institute of Science, Bangalore (IISc Bangalore)",
        ranking: "3",
        "average fee/year": "₹1,50,000",
      },
      {
        name: "National Institute of Technology, Trichy (NIT Trichy)",
        ranking: "4",
        "average fee/year": "₹1,25,000",
      },
      {
        name: "Delhi Technological University (DTU)",
        ranking: "5",
        "average fee/year": "₹1,90,000",
      },
      {
        name: "Vellore Institute of Technology (VIT)",
        ranking: "6",
        "average fee/year": "₹1,80,000",
      },
      {
        name: "Amity University",
        ranking: "7",
        "average fee/year": "₹3,50,000",
      },
      {
        name: "Birla Institute of Technology and Science, Pilani (BITS Pilani)",
        ranking: "8",
        "average fee/year": "₹4,00,000",
      },
      {
        name: "SRM Institute of Science and Technology",
        ranking: "9",
        "average fee/year": "₹2,50,000",
      },
      {
        name: "Manipal Academy of Higher Education",
        ranking: "10",
        "average fee/year": "₹3,00,000",
      },
    ],
  };
  const placementTable = {
    heading: "College Placement Statistics 2025",
    description:
      "Detailed placement statistics of top colleges, including recruiters, average packages, and highest packages offered.",
    columns: ["College Name", "Company", "Average Package", "Highest Package"],
    rows: [
      {
        "college name": "Indian Institute of Technology, Bombay (IIT Bombay)",
        company: "Google, Microsoft, Amazon",
        "average package": "₹25 LPA",
        "highest package": "₹3.5 Cr",
      },
      {
        "college name": "Indian Institute of Technology, Delhi (IIT Delhi)",
        company: "Apple, Facebook, McKinsey",
        "average package": "₹24 LPA",
        "highest package": "₹2.9 Cr",
      },
      {
        "college name": "National Institute of Technology, Trichy (NIT Trichy)",
        company: "TCS, Infosys, Wipro",
        "average package": "₹12 LPA",
        "highest package": "₹60 LPA",
      },
      {
        "college name": "Delhi Technological University (DTU)",
        company: "Flipkart, JP Morgan, Deloitte",
        "average package": "₹10 LPA",
        "highest package": "₹1.2 Cr",
      },
      {
        "college name":
          "Birla Institute of Technology and Science, Pilani (BITS Pilani)",
        company: "Amazon, Adobe, Uber",
        "average package": "₹15 LPA",
        "highest package": "₹2.1 Cr",
      },
      {
        "college name": "Vellore Institute of Technology (VIT)",
        company: "Cognizant, Accenture, Infosys",
        "average package": "₹8 LPA",
        "highest package": "₹44 LPA",
      },
      {
        "college name": "Manipal Academy of Higher Education",
        company: "Google, Siemens, IBM",
        "average package": "₹9 LPA",
        "highest package": "₹48 LPA",
      },
      {
        "college name": "Amity University",
        company: "Capgemini, HCL, EY",
        "average package": "₹6 LPA",
        "highest package": "₹28 LPA",
      },
      {
        "college name": "SRM Institute of Science and Technology",
        company: "TCS, Wipro, Infosys",
        "average package": "₹7 LPA",
        "highest package": "₹35 LPA",
      },
      {
        "college name":
          "Indian Institute of Science, Bangalore (IISc Bangalore)",
        company: "Intel, Qualcomm, NVIDIA",
        "average package": "₹20 LPA",
        "highest package": "₹1.8 Cr",
      },
    ],
  };
  const jnuFAQs = [
    {
      title: "What are the courses offered at JNU?",
      description:
        "JNU offers a wide range of undergraduate, postgraduate, and doctoral programs in arts, sciences, social sciences, languages, and engineering. Popular courses include BA (Hons), MA, MSc, MTech, and Ph.D.",
    },
    {
      title: "What is the admission process for JNU?",
      description:
        "Admissions to undergraduate and postgraduate programs are conducted through the Common University Entrance Test (CUET). For doctoral programs, entrance exams and interviews are held as part of the selection process.",
    },
    {
      title: "Does JNU provide hostel facilities?",
      description:
        "Yes, JNU provides hostel facilities for students with affordable fees. Hostels are equipped with Wi-Fi, mess facilities, and recreational areas.",
    },
    {
      title: "What are the placement statistics of JNU?",
      description:
        "JNU has a strong placement record, especially for courses in management, engineering, and international studies. Graduates secure roles in academia, government, and private sectors.",
    },
    {
      title: "What is the fee structure for undergraduate programs at JNU?",
      description:
        "JNU offers highly subsidized education, with fees for undergraduate programs as low as ₹300-₹500 per semester. Additional charges for hostels and amenities are nominal.",
    },
    {
      title: "How is the campus life at JNU?",
      description:
        "Campus life at JNU is dynamic and inclusive, with students actively participating in cultural, academic, and political events. The campus fosters intellectual discussions and holistic development.",
    },
    {
      title: "Are scholarships available at JNU?",
      description:
        "Yes, JNU provides various scholarships and financial assistance for meritorious and economically disadvantaged students. Fellowships are also available for research scholars.",
    },
    {
      title: "What is the cutoff for JNU admissions?",
      description:
        "The cutoff varies across programs and categories. It is determined based on CUET scores for undergraduate and postgraduate courses, with higher cutoffs for competitive programs.",
    },
    {
      title: "Does JNU have industry collaborations?",
      description:
        "Yes, JNU has partnerships with industries and research organizations globally, facilitating internships, research projects, and exposure to real-world challenges.",
    },
    {
      title: "What is the alumni network of JNU like?",
      description:
        "JNU boasts an illustrious alumni network with graduates excelling in academia, civil services, politics, and international organizations. Alumni actively engage with the university to mentor students and support initiatives.",
    },
  ];

  const popularCollegeCards = [
    {
      logo: "https://example.com/logos/college1.png",
      name: "Indian Institute of Technology, Bombay",
      desc: "One of India's top engineering institutes, offering world-class education and research opportunities.",
      location: "Mumbai, Maharashtra",
      estd: 1958,
      rating: 5,
      reviews: 950,
    },
    {
      logo: "https://example.com/logos/college2.png",
      name: "Delhi University",
      desc: "Renowned for its academic excellence and cultural diversity, offering courses in arts, science, and commerce.",
      location: "New Delhi, Delhi",
      estd: 1922,
      rating: 4,
      reviews: 850,
    },
    {
      logo: "https://example.com/logos/college3.png",
      name: "Indian Institute of Management, Ahmedabad",
      desc: "A premier management institute shaping the business leaders of tomorrow with innovative programs.",
      location: "Ahmedabad, Gujarat",
      estd: 1961,
      rating: 5,
      reviews: 900,
    },
    {
      logo: "https://example.com/logos/college4.png",
      name: "Jawaharlal Nehru University",
      desc: "Known for its strong focus on research and interdisciplinary studies in arts, sciences, and international studies.",
      location: "New Delhi, Delhi",
      estd: 1969,
      rating: 4,
      reviews: 750,
    },
    {
      logo: "https://example.com/logos/college5.png",
      name: "All India Institute of Medical Sciences",
      desc: "India's leading medical institution providing top-notch healthcare education and research facilities.",
      location: "New Delhi, Delhi",
      estd: 1956,
      rating: 5,
      reviews: 1000,
    },
    {
      logo: "https://example.com/logos/college6.png",
      name: "National Institute of Technology, Trichy",
      desc: "A top engineering college offering quality technical education and extensive research opportunities.",
      location: "Tiruchirappalli, Tamil Nadu",
      estd: 1964,
      rating: 4,
      reviews: 800,
    },
    {
      logo: "https://example.com/logos/college7.png",
      name: "Banaras Hindu University",
      desc: "A prestigious institution fostering education in a wide array of disciplines with a rich cultural heritage.",
      location: "Varanasi, Uttar Pradesh",
      estd: 1916,
      rating: 4,
      reviews: 600,
    },
    {
      logo: "https://example.com/logos/college8.png",
      name: "Christ University",
      desc: "A leading private university offering holistic education with a focus on values and ethics.",
      location: "Bengaluru, Karnataka",
      estd: 1969,
      rating: 4,
      reviews: 700,
    },
    {
      logo: "https://example.com/logos/college9.png",
      name: "Vellore Institute of Technology",
      desc: "A highly ranked private engineering institute with state-of-the-art infrastructure and global collaborations.",
      location: "Vellore, Tamil Nadu",
      estd: 1984,
      rating: 4,
      reviews: 850,
    },
    {
      logo: "https://example.com/logos/college10.png",
      name: "Symbiosis International University",
      desc: "A hub of international education fostering global competence with a wide range of programs.",
      location: "Pune, Maharashtra",
      estd: 2002,
      rating: 4,
      reviews: 780,
    },
  ];

  const admissionProcess = [
    "Application",
    "Examination",
    "Selection",
    "Documentation",
    "Payment",
  ];
  const universityFeatures = [
    {
      name: "Academic",
      rating: 4.6,
    },
    {
      name: "Accommodation",
      rating: 3.5,
    },
    {
      name: "Infrastructure",
      rating: 5,
    },
    {
      name: "Placement",
      rating: 4.3,
    },
  ];
  const collegeReviewCards = [
    // Academics
    {
      img: "https://example.com/review1.jpg",
      name: "Aman Kumar",
      date: "12 March 2024",
      time: "10:30 AM",
      rating: 4.5,
      category: "Academics",
      desc: "The academic curriculum is well-structured and focuses on practical learning. The professors are supportive and knowledgeable.",
    },
    {
      img: "https://example.com/review2.jpg",
      name: "Nidhi Sharma",
      date: "10 March 2024",
      time: "1:00 PM",
      rating: 4.7,
      category: "Academics",
      desc: "Faculty members are highly experienced and provide ample resources for study. The labs are well-equipped.",
    },
    {
      img: "https://example.com/review3.jpg",
      name: "Ravi Verma",
      date: "08 March 2024",
      time: "4:00 PM",
      rating: 4.3,
      category: "Academics",
      desc: "Regular seminars and workshops help in gaining industry insights. Great focus on conceptual clarity.",
    },
    {
      img: "https://example.com/review4.jpg",
      name: "Simran Gupta",
      date: "05 March 2024",
      time: "11:30 AM",
      rating: 4.6,
      category: "Academics",
      desc: "Curriculum includes the latest advancements in technology and provides a strong foundation for research.",
    },
    {
      img: "https://example.com/review5.jpg",
      name: "Rajesh Mehta",
      date: "02 March 2024",
      time: "9:00 AM",
      rating: 4.2,
      category: "Academics",
      desc: "The college conducts frequent exams and assessments, which keep students on track and focused.",
    },
    {
      img: "https://example.com/review6.jpg",
      name: "Kriti Singh",
      date: "28 February 2024",
      time: "2:30 PM",
      rating: 4.4,
      category: "Academics",
      desc: "Updated course material and collaborative projects enhance learning. The workload is balanced well.",
    },
    {
      img: "https://example.com/review7.jpg",
      name: "Aditi Tiwari",
      date: "24 February 2024",
      time: "5:00 PM",
      rating: 4.5,
      category: "Academics",
      desc: "Group discussions and class participation are highly encouraged, making classes interactive and engaging.",
    },
    {
      img: "https://example.com/review8.jpg",
      name: "Rahul Yadav",
      date: "20 February 2024",
      time: "1:15 PM",
      rating: 4.7,
      category: "Academics",
      desc: "The professors are approachable and take extra effort to ensure students understand complex topics.",
    },
    {
      img: "https://example.com/review9.jpg",
      name: "Megha Patel",
      date: "15 February 2024",
      time: "3:45 PM",
      rating: 4.8,
      category: "Academics",
      desc: "Teaching methods include real-life case studies and practical applications, which are very beneficial.",
    },
    {
      img: "https://example.com/review10.jpg",
      name: "Siddharth Anand",
      date: "12 February 2024",
      time: "12:00 PM",
      rating: 4.6,
      category: "Academics",
      desc: "Focus on research opportunities and a well-designed curriculum make learning enriching.",
    },

    // Placements
    {
      img: "https://example.com/review11.jpg",
      name: "Priya Sharma",
      date: "04 March 2024",
      time: "2:15 PM",
      rating: 4.8,
      category: "Placements",
      desc: "NIT Patna has excellent placement opportunities, with top recruiters visiting the campus. The placement cell is very active and helpful.",
    },
    {
      img: "https://example.com/review12.jpg",
      name: "Ankit Singh",
      date: "02 March 2024",
      time: "3:00 PM",
      rating: 4.6,
      category: "Placements",
      desc: "The college ensures good placement training and mock interviews. Most students are placed in top companies.",
    },
    {
      img: "https://example.com/review13.jpg",
      name: "Neha Jha",
      date: "28 February 2024",
      time: "1:30 PM",
      rating: 4.4,
      category: "Placements",
      desc: "The placement percentage is consistently high, and companies from various industries come for hiring.",
    },
    {
      img: "https://example.com/review14.jpg",
      name: "Ravi Kumar",
      date: "25 February 2024",
      time: "10:45 AM",
      rating: 4.7,
      category: "Placements",
      desc: "The college provides internships in reputed companies, which later convert into full-time offers.",
    },
    {
      img: "https://example.com/review15.jpg",
      name: "Sneha Roy",
      date: "20 February 2024",
      time: "9:00 AM",
      rating: 4.5,
      category: "Placements",
      desc: "The alumni network is strong, which helps in connecting with companies for job opportunities.",
    },
    {
      img: "https://example.com/review16.jpg",
      name: "Vikash Yadav",
      date: "15 February 2024",
      time: "4:30 PM",
      rating: 4.6,
      category: "Placements",
      desc: "The placement process is seamless, and students are well-prepared for technical and HR interviews.",
    },
    {
      img: "https://example.com/review17.jpg",
      name: "Shivam Gupta",
      date: "10 February 2024",
      time: "11:15 AM",
      rating: 4.8,
      category: "Placements",
      desc: "Top companies like Google, Microsoft, and Infosys visit the campus regularly for placements.",
    },
    {
      img: "https://example.com/review18.jpg",
      name: "Preeti Kumari",
      date: "08 February 2024",
      time: "2:45 PM",
      rating: 4.4,
      category: "Placements",
      desc: "Specialized training sessions and soft-skills workshops improve employability among students.",
    },
    {
      img: "https://example.com/review19.jpg",
      name: "Ajay Mehta",
      date: "05 February 2024",
      time: "6:00 PM",
      rating: 4.9,
      category: "Placements",
      desc: "Campus recruitment is top-notch, with a diverse range of companies offering attractive packages.",
    },
    {
      img: "https://example.com/review20.jpg",
      name: "Ritu Verma",
      date: "01 February 2024",
      time: "12:30 PM",
      rating: 4.6,
      category: "Placements",
      desc: "Students get placed in core and non-core fields, depending on their preferences and skills.",
    },

    // Repeat similar blocks for Infrastructure, Hostel Life, Events, Scholarships, Research, Collaborations, Rankings, and Extracurricular Activities...
  ];
  const dummyArray = [
    "Lorem ipsum dolor sit amet consectetur adipisicing elit",
    "Lorem ipsum dolor sit amet consectetur adipisicing elit",
    "Lorem ipsum dolor sit amet consectetur adipisicing elit",
    "Lorem ipsum dolor sit amet consectetur adipisicing elit",
  ];

  return (
    <>
      {(tabActiveTab === "Info" || tabActiveTab === "Course & Fee") && (
        <div>
          <h3 className="text-lg font-raleway font-bold">About University</h3>
          <p className="text-sm text-[var(--muted-color)] ">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Cmagni quia
            necessitatibus sed incidunt ab cumque velit, libero adipisci
            quisquam neque, voluptatum quis aliquam ipsa ad earum? Amet quod
            molestias repudiandae, asperiores cumque optio vel pariatur odio
            illo. Rerum nulla sed quidem sit expedita. At libero quibusdam
            pariatur ipsum cupiditate amet officiis repellat odit reiciendis,
            magni soluta incidunt, earum fugit, harum voluptatibus est eveniet
            accusamus. Suscipit, voluptas molestiae magni facilis repudiandae,
            saepe cum esse fuga aut eveniet doloribus vitae cupiditate
            consequatur autem, fugit possimus!
          </p>
          <p className="text-sm mt-3 mb-5 text-[var(--muted-color)] ">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Cmagni quia
            necessitatibus sed incidunt ab cumque velit, libero adipisci
            quisquam neque, voluptatum quis aliquam ipsa ad earum? Amet quod
            molestias repudiandae, asperiores cumque optio vel pariatur odio
            illo. Rerum nulla sed quidem sit expedita. At libero quibusdam
            pariatur ipsum cupiditate amet officiis repellat odit reiciendis,
            magni soluta incidunt, earum fugit, harum voluptatibus est eveniet
            accusamus. Suscipit, voluptas molestiae magni facilis repudiandae,
            saepe cum esse fuga aut eveniet doloribus vitae cupiditate
            consequatur autem, fugit possimus!
          </p>

          {tabActiveTab === "Info" && (
            <>
              <MajorTable tableData={universityOverview} />
              <div className="h-[200px] my-3 w-full">
                <img
                  loading="lazy"
                  src="/Ad_img/college-details-info.png"
                  alt="ads"
                  className="h-full w-full grayscale-[.5] object-cover"
                />
              </div>
            </>
          )}

          <MajorTable tableData={admissionDates2025} />

          <h3 className="text-lg font-raleway font-bold mt-5 mb-3">
            NIT Patna{" "}
            <span className=" text-[var(--active-color)] ">Popular</span>{" "}
            Courses
          </h3>
          <p className="text-sm text-[var(--muted-color)] ">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Cmagni quia
            necessitatibus sed incidunt ab cumque velit, libero adipisci
            quisquam neque, voluptatum quis aliquam ipsa ad earum? Amet quod
            molestias repudiandae, asperiores cumque optio vel pariatur odio
            illo. Rerribus vitae cupiditate consequatur autem, fugit possimus!
          </p>

          <div>
            {courseCardDetails.map((course, index) => (
              <CourseCard key={index} object={course} />
            ))}
            {tabActiveTab === "Course & Fee" && <RenderPagination />}
          </div>
          <div className="bg-[var(--college-card-bg-color)] mt-5 border shadow-md rounded-lg pt-3">
            <h3 className="text-lg font-raleway font-bold  px-2">
              Popular{" "}
              <span className=" text-[var(--active-color)] ">Engineering</span>{" "}
              Colleges
            </h3>
            <p className="text-sm text-[var(--muted-color)] pb-3 px-2 ">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Cmagni
              quia necessitatibus sed incidunt ab cumque velit, libero adipisci
              quisquam neque, voluptatum quis aliquam ipsa ad earum?
            </p>
            <hr />
            {popularCollegeCards.map((college, index) => (
              <span key={index}>
                <PopularCollegeCard object={college} />
              </span>
            ))}
            <div className="flex justify-center mt-5 my-4">
              <button className="shadow-md text-[var(--active-color)] border-[var(--active-color)] hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] flex gap-2 items-center rounded-full px-3 text-xs font-semibold border py-2">
                View More{" "}
                <span className="text-sm">
                  <MdKeyboardArrowRight />
                </span>
              </button>
            </div>
          </div>

          <Confused/>
          {tabActiveTab === "Info" && (
            <>
              <div className="mb-5">
                <h3 className="text-lg font-raleway font-bold mt-3">
                  <span className=" text-[var(--active-color)] ">
                    Admission
                  </span>{" "}
                  Process
                </h3>
                <p className="text-[var(--muted-color)] mb-3 text-sm">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Accusamus minus officiis quis esse facilis corporis eos autem
                  quos tenetur, sunt culpa dolorem eveniet asperiores eius
                  eligendi, enim maiores cupiditate magnam.
                </p>
                <MajorTimeLine object={admissionProcess} />
              </div>
              <div className="mb-5 bg-[var(--college-card-bg-color)] px-2 py-3 rounded-lg ">
                <h3 className="text-lg font-raleway font-bold ">
                  University{" "}
                  <span className=" text-[var(--active-color)] ">
                    Invornment
                  </span>{" "}
                </h3>
                <p className="text-[var(--muted-color)] mb-3 text-sm">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Accusamus minus officiis quis esse facilis corporis eos autem
                  quos tenetur, sunt culpa dolorem eveniet asperiores eius
                  eligendi, enim maiores cupiditate magnam.
                </p>
                <ul className="list-disc text-[var(--muted-color)] pl-6 text-sm">
                  <ListMap object={dummyArray} />
                </ul>
              </div>
              <div className="h-[200px] my-5 w-full">
                <img
                  loading="lazy"
                  src="/Ad_img/college-details-info.png"
                  alt="ads"
                  className="h-full w-full grayscale-[.5] object-cover"
                />
              </div>
              <div className="mb-5 bg-[var(--college-card-bg-color)] px-2 py-3 rounded-lg ">
                <h3 className="text-lg font-raleway font-bold ">
                  Why This University Best ?
                </h3>
                <p className="text-[var(--muted-color)] mb-3 text-sm">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Accusamus minus officiis quis esse facilis corporis eos autem
                  quos tenetur, sunt culpa dolorem eveniet asperiores eius
                  eligendi, enim maiores cupiditate magnam.
                </p>
                <ul className="list-disc text-[var(--muted-color)] pl-6 text-sm">
                  <ListMap object={dummyArray} />
                </ul>
              </div>
            </>
          )}
        </div>
      )}
      {tabActiveTab === "Ranking" && (
        <div className="py-3 px-2 mb-5 rounded-lg bg-[var(--college-card-bg-color)]">
          <MajorTable tableData={collegeComparison} runSpan={true} />
        </div>
      )}

      {tabActiveTab === "Placement" && (
        <>
          <div className="py-3 px-2 mb-5 rounded-lg bg-[var(--college-card-bg-color)]">
            <MajorTable tableData={placementTable} />
          </div>
        </>
      )}

      {tabActiveTab !== "Review" && (
        <>
          <div className="w-full h-[300px] rounded-lg overflow-hidden ">
            <ReactPlayer
              width="100%"
              height="100%"
              url={`https://youtu.be/UTky8eipUhA?si=JIkmwyLhQzUcbbIc`}
              config={{
                youtube: {
                  playerVars: { showinfo: 1 },
                  rel: 0,
                },
              }}
              light={
                <img
                  src="https://images.unsplash.com/photo-1525921429624-479b6a26d84d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29sbGVnZXxlbnwwfHwwfHx8MA%3D%3D"
                  className="size-full object-cover"
                  alt="Thumbnail"
                />
              }
              controls
            />
          </div>
          <div className=" my-5">
            <ImageGallery />
          </div>
        </>
      )}

      <div className="bg-gradient-to-r from-[var(--color1)] to-[var(--color2)] mb-5 relative flex justify-between rounded-lg p-3">
        <div className="flex flex-col justify-center md:pl-3">
          <p className="text-sm text-[#ffffffde] uppercase">Mbbs in india</p>
          <h4 className="font-bold font-raleway text-xl text-white ">
            Top Government University in India
          </h4>
          <p className="text-sm text-[#ffffffde]">Admission Open 2024-2025</p>

          <button className="shadow-md w-fit mt-5 bg-[var(--color2)] text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--color2)] flex gap-2 items-center rounded-full px-4 text-sm font-semibold border border-transparent hover:border-white py-2">
            Apply Now <FaLongArrowAltRight />
          </button>
        </div>
        <div>
          <img
            loading="lazy"
            src="/Others/apply-college.png"
            alt=""
            className="-mb-3 pt-3"
          />
        </div>
      </div>

      <h3 className="text-lg my-3 font-raleway font-bold px-2">
        NIT Patna Review & Rating
      </h3>
      <div className="flex flex-col gap-3 md:flex-row md:gap-5">
        <div className="flex justify-center items-center shadow-md aspect-[16/9] h-[130px] rounded-lg bg-[var(--college-card-bg-color)]">
          <p className="flex items-center gap-2">
            <FaStar className="text-yellow-500 text-4xl" />
            <span className="text-5xl font-raleway font-bold">4.8/5</span>
          </p>
        </div>
        <div className="flex-1 text-right px-3 py-3 shadow-md  h-[130px] rounded-lg bg-[var(--college-card-bg-color)]">
          <div className="flex gap-3 items-center">
            <p className="flex items-center whitespace-nowrap gap-1">
              <FaStar className="text-yellow-500" />
              <span className=" font-raleway font-bold">1-2</span>
            </p>
            <Progress value={33} className=" h-3" />
            <p className="font-raleway font-bold">854</p>
          </div>
          <div className="flex gap-3 items-center">
            <p className="flex items-center whitespace-nowrap gap-1">
              <FaStar className="text-yellow-500" />
              <span className=" font-raleway font-bold">2-3</span>
            </p>
            <Progress value={43} className=" h-3" />
            <p className="font-raleway font-bold">1024</p>
          </div>
          <div className="flex gap-3 items-center">
            <p className="flex items-center whitespace-nowrap gap-1">
              <FaStar className="text-yellow-500" />
              <span className=" font-raleway font-bold">3-4</span>
            </p>
            <Progress value={23} className=" h-3" />
            <p className="font-raleway font-bold">754</p>
          </div>
          <div className="flex gap-3 items-center">
            <p className="flex items-center whitespace-nowrap gap-1">
              <FaStar className="text-yellow-500" />
              <span className=" font-raleway font-bold">4-5</span>
            </p>
            <Progress value={83} className=" h-3" />
            <p className="font-raleway font-bold">1854</p>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-5 mt-3">
        {universityFeatures.map((feature, index) => (
          <CollegeFeaturesCard key={index} object={feature} />
        ))}
      </div>

      <div className="flex flex-col gap-5 my-5">
        {collegeReviewCards.map((review, index) => (
          <CollegeReviews key={index} object={review} />
        ))}
      </div>
      {tabActiveTab === "Review" && <CommentForm />}

      <div className="py-3 px-2 mt-5 rounded-lg bg-[var(--college-card-bg-color)]">
        <h3 className="text-lg font-raleway mb-3 font-extrabold ">
          FAQ&apos;s About JEE Mains !
        </h3>
        <MajorAccordion object={jnuFAQs} />
        <p className="text-center font-raleway mt-4 text-sm font-semibold text-[var(--muted-color)]">
          Did you get your answer?
          <span className="text-[var(--active-color)] cursor-pointer hover:border-b-2 border-[var(--active-color)] ">
            Know More
          </span>
        </p>
      </div>
    </>
  );
};

export default UnivarsityDetailsTabContent;
