"use client";
import CollegeFeaturesCard from "@/components/CollegeFeaturesCard";
import CollegeReviews from "@/components/CollegeReviews";
import CourseCard from "@/components/CourseCard";
import FacalityCard from "@/components/FacalityCard";
import ImageGallery from "@/components/ImageGallery";
import ListMap from "@/components/ListMap";
import CommentForm from "@/components/MajorComponents/CommentForm";
import MajorAccordion from "@/components/MajorComponents/MajorAccordion";
import MajorTable from "@/components/MajorComponents/MajorTable";
import MajorTimeLine from "@/components/MajorComponents/MajorTimeLine";
import MajorPagination from "@/components/MajorPagination";
import NewsCard from "@/components/NewsCard";
import PopularCollegeCard from "@/components/PopularCollegeCard";
import RecentPlacedCard from "@/components/RecentPlacedCard";
import Chart from "@/components/MajorComponents/Chart";
import { Progress } from "@/components/ui/progress";
import useAppStore from "@/Store/useAppStore";
import { FaLongArrowAltRight, FaStar } from "react-icons/fa";
import { MdKeyboardArrowRight, MdOutlineFileDownload } from "react-icons/md";
import ReactPlayer from "react-player";
import RenderPagination from "@/components/CombinedDetails/RenderPagination";

const CollegeDetailsTabContent = () => {
  const { tabActiveTab } = useAppStore();

  const nitPatnaDetails = {
    heading: "NIT Patna Highlight : 2024",
    description:
      "A comprehensive overview of NIT Patna's key features and highlights to assist prospective students in making informed decisions.",
    columns: ["Particulars", "NIT Patna Admission Highlight"],
    rows: [
      {
        particulars: "Courses Offered",
        "nit patna admission highlight": "B.Tech, M.Tech, MBA, Ph.D.",
      },
      {
        particulars: "Campus Facilities",
        "nit patna admission highlight": "Library, Hostel, Gym, Wi-Fi.",
      },
      {
        particulars: "Admission Process",
        "nit patna admission highlight": "JEE, GATE, CAT-based admissions.",
      },
      {
        particulars: "Scholarships",
        "nit patna admission highlight":
          "Merit, Need, Government scholarships.",
      },
      {
        particulars: "Placement",
        "nit patna admission highlight": "Highest: 43 LPA, Avg: 8.2.",
      },
      {
        particulars: "Faculty",
        "nit patna admission highlight": "Experienced Ph.D. professors.",
      },
      {
        particulars: "Hostel & Campus Life",
        "nit patna admission highlight": "Secure hostels, vibrant campus.",
      },
      {
        particulars: "Research & Development",
        "nit patna admission highlight": "Advanced labs, funded projects.",
      },
      {
        particulars: "Cutoff",
        "nit patna admission highlight": "High ranks for CSE, ECE.",
      },
      {
        particulars: "Accreditation",
        "nit patna admission highlight": "NAAC A, AICTE approved.",
      },
      {
        particulars: "Location & Accessibility",
        "nit patna admission highlight": "Central Patna, well-connected.",
      },
    ],
  };
  const eligibleByCourse = {
    heading: "NIT Patna Eligibility and Fee Structure : 2024",
    description:
      "Comprehensive details about the eligibility criteria and annual fee structure for courses offered at NIT Patna.",
    columns: ["Course", "Eligibility Criteria", "Fee (per year)"],
    rows: [
      {
        course: "B.Tech",
        "eligibility criteria": "10+2 with JEE Main qualification.",
        "fee (per year)": "₹1,62,500",
      },
      {
        course: "M.Tech",
        "eligibility criteria": "B.Tech with GATE qualification.",
        "fee (per year)": "₹1,10,000",
      },
      {
        course: "MBA",
        "eligibility criteria": "Graduation with CAT qualification.",
        "fee (per year)": "₹1,20,000",
      },
      {
        course: "Ph.D.",
        "eligibility criteria": "Master's degree with GATE/NET qualification.",
        "fee (per year)": "₹50,000",
      },
      {
        course: "Diploma",
        "eligibility criteria": "10th pass with relevant entrance test.",
        "fee (per year)": "₹35,000",
      },
      {
        course: "Certification Programs",
        "eligibility criteria":
          "Varies by program; basic qualifications required.",
        "fee (per year)": "₹15,000 - ₹50,000",
      },
    ],
  };
  const seatIntakeByCourse = {
    heading: "NIT Patna Seat Intake : 2024",
    description:
      "Details of seat intake for various courses offered at NIT Patna to assist prospective students in understanding the availability of seats.",
    columns: ["Course", "Seat Intake"],
    rows: [
      {
        course: "B.Tech",
        "seat intake": "830",
      },
      {
        course: "M.Tech",
        "seat intake": "150",
      },
      {
        course: "MBA",
        "seat intake": "60",
      },
      {
        course: "Ph.D.",
        "seat intake": "50",
      },
      {
        course: "Diploma",
        "seat intake": "40",
      },
      {
        course: "Certification Programs",
        "seat intake": "Varies by program",
      },
    ],
  };

  const collegeDetails = {
    description:
      "An overview of the college's key features including courses, infrastructure, and amenities to help prospective students make informed decisions.",
    columns: ["Category", "Details"],
    rows: [
      {
        category: "Courses Offered",
        details:
          "B.Tech, M.Tech, MBA, BBA, Ph.D., Diploma, and Certification programs in various disciplines.",
      },
      {
        category: "Campus Facilities",
        details:
          "Library, Sports Complex, Hostel (separate for boys and girls), Cafeteria, Wi-Fi-enabled campus, Medical Center, and Gymnasium.",
      },
      {
        category: "Admission Process",
        details:
          "Admissions are based on national/state-level entrance exams such as JEE, GATE, CAT, or the college's own entrance test, followed by an interview or counseling.",
      },
      {
        category: "Scholarships",
        details:
          "Merit-based scholarships, Need-based financial aid, Government-funded scholarships, and Special scholarships for sports and differently-abled students.",
      },
      {
        category: "Placement",
        details:
          "Top recruiters include TCS, Infosys, Wipro, Google, Amazon, Microsoft, and Deloitte. The highest package offered is 50 LPA, and the average package is 6 LPA.",
      },
      {
        category: "Faculty",
        details:
          "Highly qualified faculty members with Ph.D. degrees and industry experience. Regular guest lectures by industry experts and alumni.",
      },
      {
        category: "Hostel & Campus Life",
        details:
          "Fully furnished hostels with 24/7 security, mess facilities, recreation rooms, and a vibrant campus life with clubs, cultural events, and fests.",
      },
      {
        category: "Research & Development",
        details:
          "State-of-the-art R&D facilities with funding from government and private organizations. Collaboration with international universities for research programs.",
      },
      {
        category: "Cutoff",
        details:
          "Cutoffs vary annually based on the entrance exam scores, with higher preferences for top branches like CSE, ECE, and Mechanical.",
      },
      {
        category: "Accreditation",
        details:
          "Accredited by NAAC with an A+ grade and approved by AICTE and UGC.",
      },
      {
        category: "Location & Accessibility",
        details:
          "Situated in a prime location with excellent connectivity via road, rail, and air. Shuttle services available for students from nearby cities.",
      },
    ],
  };
  const collegeFacilities = [
    "Library with extensive resources",
    "Sports Complex with indoor and outdoor facilities",
    "Separate hostels for boys and girls with 24/7 security",
    "Cafeteria offering hygienic and affordable meals",
    "Wi-Fi enabled campus with high-speed internet",
    "Medical Center with on-campus doctor and emergency services",
    "Gymnasium with modern equipment",
    "Auditorium for seminars, cultural events, and guest lectures",
    "Recreation rooms with indoor games and TV",
    "Smart classrooms with audio-visual learning tools",
    "State-of-the-art laboratories for practical learning",
    "Incubation center for startups and innovation",
    "Shuttle service for nearby cities and towns",
    "Banking and ATM facilities within the campus",
    "Eco-friendly campus with rainwater harvesting and solar power",
    "Career development and placement cell for job assistance",
    "24/7 power backup and clean drinking water facilities",
    "Amphitheater for open-air events",
    "Student activity centers for clubs and organizations",
    "On-campus convenience store for daily essentials",
  ];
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
  const mediaContents = [
    {
      thumbnail: "https://example.com/thumbnails/thumbnail1.jpg",
      video: "https://example.com/videos/video1.mp4",
    },
    {
      thumbnail: "https://example.com/thumbnails/thumbnail2.jpg",
      video: "https://example.com/videos/video2.mp4",
    },
    {
      thumbnail: "https://example.com/thumbnails/thumbnail3.jpg",
      video: "https://example.com/videos/video3.mp4",
    },
    {
      thumbnail: "https://example.com/thumbnails/thumbnail4.jpg",
      video: "https://example.com/videos/video4.mp4",
    },
    {
      thumbnail: "https://example.com/thumbnails/thumbnail5.jpg",
      video: "https://example.com/videos/video5.mp4",
    },
    {
      thumbnail: "https://example.com/thumbnails/thumbnail6.jpg",
      video: "https://example.com/videos/video6.mp4",
    },
    {
      thumbnail: "https://example.com/thumbnails/thumbnail7.jpg",
      video: "https://example.com/videos/video7.mp4",
    },
    {
      thumbnail: "https://example.com/thumbnails/thumbnail8.jpg",
      video: "https://example.com/videos/video8.mp4",
    },
    {
      thumbnail: "https://example.com/thumbnails/thumbnail9.jpg",
      video: "https://example.com/videos/video9.mp4",
    },
    {
      thumbnail: "https://example.com/thumbnails/thumbnail10.jpg",
      video: "https://example.com/videos/video10.mp4",
    },
  ];
  const nitPatnaFAQs = [
    {
      title: "What are the courses offered at NIT Patna?",
      description:
        "NIT Patna offers undergraduate, postgraduate, and doctoral programs in engineering, architecture, and sciences. Popular courses include B.Tech, M.Tech, B.Arch, and Ph.D.",
    },
    {
      title: "What is the admission process for NIT Patna?",
      description:
        "Admissions to undergraduate programs are through JEE Main, while GATE is required for M.Tech admissions. B.Arch admissions are based on NATA or JEE Main Paper 2 scores.",
    },
    {
      title: "Does NIT Patna provide hostel facilities?",
      description:
        "Yes, NIT Patna provides separate hostel facilities for boys and girls with amenities like Wi-Fi, mess, and recreational areas.",
    },
    {
      title: "What are the placement statistics of NIT Patna?",
      description:
        "NIT Patna has a strong placement record, with top recruiters visiting the campus. The average placement percentage is over 90%, with students securing roles in renowned companies.",
    },
    {
      title: "What is the fee structure for B.Tech at NIT Patna?",
      description:
        "The approximate fee for the B.Tech program is around ₹1.5 lakh per year, excluding hostel and other charges. Fee waivers and scholarships are available for eligible students.",
    },
    {
      title: "How is the campus life at NIT Patna?",
      description:
        "Campus life at NIT Patna is vibrant, with various student clubs, cultural events, and technical fests that provide opportunities for skill development and networking.",
    },
    {
      title: "Are scholarships available at NIT Patna?",
      description:
        "Yes, NIT Patna offers scholarships and financial assistance to meritorious and economically weaker students. Scholarships are provided based on academic performance and category.",
    },
    {
      title: "What is the cutoff for NIT Patna admissions?",
      description:
        "The cutoff varies each year based on the course and category. For B.Tech, the cutoff is determined by JEE Main ranks and differs across disciplines.",
    },
    {
      title: "Does NIT Patna have industry collaborations?",
      description:
        "Yes, NIT Patna has collaborations with various industries and organizations, providing students with internship opportunities and exposure to real-world challenges.",
    },
    {
      title: "What is the alumni network of NIT Patna like?",
      description:
        "NIT Patna boasts a strong alumni network with graduates excelling in diverse fields worldwide. Alumni often participate in events and mentor current students.",
    },
  ];
  const collegeFeatures = [
    {
      name: "Infrastructure",
      rating: 4.6,
    },
    {
      name: "Campus",
      rating: 3.5,
    },
    {
      name: "Faculty",
      rating: 5,
    },
    {
      name: "College Life",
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

  const placementHighlight = {
    heading: "NIT Patna Placement Highlights : 2025",
    description:
      "An overview of placement statistics for NIT Patna, including key highlights of the 2025 placement season.",
    columns: ["Particulars", "Placement Statics (2025)"],
    rows: [
      {
        particulars: "Highest Package",
        "placement statics (2025)": "₹50 LPA",
      },
      {
        particulars: "Average Package",
        "placement statics (2025)": "₹8.2 LPA",
      },
      {
        particulars: "Top Recruiters",
        "placement statics (2025)": "Google, Amazon, Microsoft, TCS",
      },
      {
        particulars: "Placement Percentage",
        "placement statics (2025)": "90%",
      },
      {
        particulars: "Number of Offers",
        "placement statics (2025)": "800+",
      },
      {
        particulars: "Top Branch",
        "placement statics (2025)": "CSE (Highest Average Package)",
      },
      {
        particulars: "Internship Opportunities",
        "placement statics (2025)": "Pre-placement offers via internships",
      },
    ],
  };
  const branchWisePackage = {
    heading: "NIT Patna Branch-wise Placement Packages : 2025",
    description:
      "A detailed overview of the highest and average placement packages offered for each branch at NIT Patna during the 2025 placement season.",
    columns: ["Branch", "Highest Package", "Average Package"],
    rows: [
      {
        branch: "Computer Science and Engineering (CSE)",
        "highest package": "₹50 LPA",
        "average package": "₹15 LPA",
      },
      {
        branch: "Electronics and Communication Engineering (ECE)",
        "highest package": "₹30 LPA",
        "average package": "₹10 LPA",
      },
      {
        branch: "Electrical Engineering (EE)",
        "highest package": "₹25 LPA",
        "average package": "₹8 LPA",
      },
      {
        branch: "Mechanical Engineering (ME)",
        "highest package": "₹20 LPA",
        "average package": "₹7 LPA",
      },
      {
        branch: "Civil Engineering (CE)",
        "highest package": "₹18 LPA",
        "average package": "₹6 LPA",
      },
      {
        branch: "Architecture",
        "highest package": "₹15 LPA",
        "average package": "₹5.5 LPA",
      },
    ],
  };
  const placementComparison = {
    heading: "Placement Comparison: NIT Patna vs Other Top Colleges (2025)",
    description:
      "A detailed comparison of placement statistics between NIT Patna and other leading engineering colleges in India for the 2025 placement season.",
    columns: ["College", "Highest Package", "Average Package", "Placement Rate"],
    rows: [
      {
        college: "NIT Patna",
        "highest package": "₹50 LPA",
        "average package": "₹8.2 LPA",
        "placement rate": "90%",
      },
      {
        college: "IIT Bombay",
        "highest package": "₹3.2 Cr (International)",
        "average package": "₹25 LPA",
        "placement rate": "95%",
      },
      {
        college: "NIT Trichy",
        "highest package": "₹60 LPA",
        "average package": "₹12 LPA",
        "placement rate": "92%",
      },
      {
        college: "BITS Pilani",
        "highest package": "₹2 Cr (International)",
        "average package": "₹14 LPA",
        "placement rate": "93%",
      },
      {
        college: "IIT Kharagpur",
        "highest package": "₹2.6 Cr (International)",
        "average package": "₹20 LPA",
        "placement rate": "94%",
      },
      {
        college: "NIT Surathkal",
        "highest package": "₹50 LPA",
        "average package": "₹10 LPA",
        "placement rate": "90%",
      },
    ],
  };
  const courseWisePlacement = {
    heading: "NIT Patna Course-wise Placement Details : 2025",
    description:
      "Detailed course-wise placement particulars, including highest and average packages offered during the 2025 placement season at NIT Patna.",
    columns: ["Course", "Placement Particulars", "Highest Package", "Average Package"],
    rows: [
      {
        course: "B.Tech (CSE)",
        "placement particulars": "Top recruiters: Google, Amazon, Microsoft, TCS.",
        "highest package": "₹50 LPA",
        "average package": "₹15 LPA",
      },
      {
        course: "B.Tech (ECE)",
        "placement particulars": "Top recruiters: Qualcomm, Texas Instruments, Bosch.",
        "highest package": "₹30 LPA",
        "average package": "₹10 LPA",
      },
      {
        course: "B.Tech (ME)",
        "placement particulars": "Top recruiters: Tata Motors, Mahindra, L&T.",
        "highest package": "₹22 LPA",
        "average package": "₹8 LPA",
      },
      {
        course: "B.Tech (EE)",
        "placement particulars": "Top recruiters: NTPC, Adani, Siemens.",
        "highest package": "₹25 LPA",
        "average package": "₹9 LPA",
      },
      {
        course: "MBA",
        "placement particulars": "Top recruiters: Deloitte, EY, Cognizant, ICICI Bank.",
        "highest package": "₹20 LPA",
        "average package": "₹10 LPA",
      },
      {
        course: "M.Tech (CSE)",
        "placement particulars": "Top recruiters: Amazon, Wipro, Infosys.",
        "highest package": "₹30 LPA",
        "average package": "₹12 LPA",
      },
      {
        course: "M.Tech (ECE)",
        "placement particulars": "Top recruiters: Samsung, Bosch, Philips.",
        "highest package": "₹28 LPA",
        "average package": "₹11 LPA",
      },
      {
        course: "Ph.D.",
        "placement particulars": "Research roles in top tech firms and universities.",
        "highest package": "₹20 LPA",
        "average package": "₹8 LPA",
      },
    ],
  };
  const facultyData = [
    {
      name: "Dr. Jane Doe",
      designation: "Associate Professor",
      department: "Computer Science and Engineering",
      expertise: ["AI", "Machine Learning", "Data Mining"]
    },
    {
      name: "Dr. John Smith",
      designation: "Professor",
      department: "Electrical Engineering",
      expertise: ["Power Systems", "Renewable Energy", "Smart Grids"]
    },
    {
      name: "Dr. Emily Brown",
      designation: "Assistant Professor",
      department: "Mechanical Engineering",
      expertise: ["Robotics", "Automation", "Control Systems"]
    }
    
  ]
  const nitPatnaScholarships = {
    heading: "NIT Patna Scholarships : 2025",
    description:
      "An overview of the scholarships available at NIT Patna for the academic year 2025, detailing eligibility and amount.",
    columns: ["Scholarship Type", "Eligibility", "Amount"],
    rows: [
      {
        "scholarship type": "Merit-based Scholarship",
        eligibility: "Top performers in entrance exams and academics",
        amount: "₹50,000 to ₹1,00,000 per annum",
      },
      {
        "scholarship type": "Need-based Financial Aid",
        eligibility: "Students from economically weaker sections",
        amount: "Up to ₹1,00,000 per annum",
      },
      {
        "scholarship type": "Government Scholarships",
        eligibility: "Students eligible under government schemes (e.g., SC/ST/OBC)",
        amount: "Varies as per government norms",
      },
      {
        "scholarship type": "Sports Scholarship",
        eligibility: "Students with outstanding achievements in sports",
        amount: "Up to ₹50,000 per annum",
      },
      {
        "scholarship type": "Differently-abled Scholarship",
        eligibility: "Students with disabilities (as per government norms)",
        amount: "Varies, typically ₹25,000 to ₹50,000 per annum",
      },
      {
        "scholarship type": "Alumni Scholarship",
        eligibility: "Top students nominated by alumni association",
        amount: "₹30,000 per annum",
      },
    ],
  };
  const nitPatnaNews = [
    {
      title: "NIT Patna Annual TechFest 2025: Innovations Unleashed",
      date: "2024-03-15",
      imgUrl: "images/techfest_2025.jpg",
      description: "Join us for the Annual TechFest 2025, showcasing cutting-edge tech innovations and student projects.",
    },
    {
      title: "NIT Patna Hosts National Conference on AI",
      date: "2024-01-20",
      imgUrl: "images/ai_conference_2025.jpg",
      description: "A national conference on Artificial Intelligence, bringing together experts, researchers, and students.",
    },
    {
      title: "NIT Patna Cultural Fest 2024: A Grand Celebration",
      date: "2024-12-13",
      imgUrl: "images/cultural_fest_2024.jpg",
      description: "A grand event celebrating culture, music, and art, with performances from top artists.",
    },
    {
      title: "NIT Patna Alumni Meet 2024: Connecting the Past and Future",
      date: "2024-11-25",
      imgUrl: "images/alumni_meet_2024.jpg",
      description: "Alumni meet to reconnect, share experiences, and inspire current students for future endeavors.",
    },
    {
      title: "NIT Patna Research Symposium 2025: Future of Engineering",
      date: "2025-01-10",
      imgUrl: "images/research_symposium_2025.jpg",
      description: "A symposium focused on the latest advancements in engineering research and innovation.",
    },
  ];
  

  return (
    <>
     
      {(tabActiveTab === "Info" || tabActiveTab === "Course & Fee") && (
        <div>
          <h3 className="text-lg font-raleway font-bold">
            About College/University
          </h3>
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
          <p className="text-sm mt-3 text-[var(--muted-color)] ">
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
              <h3 className="text-lg mt-5 font-raleway font-bold">
                About College/University Overview
              </h3>
              <MajorTable tableData={collegeDetails} />

              <h3 className="text-lg font-raleway font-bold mt-5 mb-3">
                <span className=" text-[var(--active-color)] ">Facility</span>{" "}
                of College
              </h3>
              <p className="text-sm text-[var(--muted-color)] ">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Cmagni
                quia necessitatibus sed incidunt ab cumque velit, libero
                adipisci
              </p>
              <ul className=" mt-3 pl-3 text-sm text-[var(--muted-color)]">
                <ListMap object={collegeFacilities} />
              </ul>
              <div className="h-[200px] my-3 w-full">
                <img
                  src="/Ad_img/college-details-info.png"
                  alt="ads"
                  className="h-full w-full grayscale-[.5] object-cover"
                />
              </div>
            </>
          )}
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
            {tabActiveTab === "Course & Fee" && (
              <RenderPagination/>
            )}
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
          {tabActiveTab === "Info" && (
            <>
              <div className="h-[200px] my-5 w-full">
                <img
                  src="/Ad_img/college-details-info.png"
                  alt="ads"
                  className="h-full w-full grayscale-[.5] object-cover"
                />
              </div>
              <div className="border px-2 py-3 rounded-lg">
                <h3 className="text-lg font-raleway font-bold">
                  Know More About{" "}
                  <span className=" text-[var(--active-color)] ">
                    NIT Patna
                  </span>
                </h3>
                <p className="text-sm text-[var(--muted-color)] ">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Cmagni quia necessitatibus sed cumque optio vel pariatur odio
                  illo. Rerribus vitae cupiditate consequatur autem, fugit
                  possimus!
                </p>
                <div className="flex gap-3 text-[var(--active-color)] mt-3 ">
                  <button className="shadow-md hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] flex gap-2 items-center rounded-full px-3 text-xs font-semibold border py-2">
                    Download Brochure{" "}
                    <span className="text-sm">
                      <MdOutlineFileDownload />
                    </span>
                  </button>
                  <button className="shadow-md hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] flex gap-2 items-center rounded-full px-3 text-xs font-semibold border py-2">
                    View Facilities{" "}
                    <span className="text-sm">
                      <MdKeyboardArrowRight />
                    </span>
                  </button>
                  <button className="shadow-md hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] flex gap-2 items-center rounded-full px-3 text-xs font-semibold border py-2">
                    View Courses{" "}
                    <span className="text-sm">
                      <MdKeyboardArrowRight />
                    </span>
                  </button>
                  <button className="shadow-md hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] flex gap-2 items-center rounded-full px-3 text-xs font-semibold border py-2">
                    Placements{" "}
                    <span className="text-sm">
                      <MdKeyboardArrowRight />
                    </span>
                  </button>
                  <button className="shadow-md hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] flex gap-2 items-center rounded-full px-3 text-xs font-semibold border py-2">
                    Activities{" "}
                    <span className="text-sm">
                      <MdKeyboardArrowRight />
                    </span>
                  </button>
                </div>
              </div>
            </>
          )}

          <div className="bg-[var(--ask-question-bg-color)] my-5 relative flex justify-between rounded-lg p-3">
            <div>
              <h4 className="font-bold font-raleway text-lg">
                Are you confused into selecting College or Courses ?
              </h4>
              <ul className="list-disc pl-6 mt-2 text-sm">
                <ListMap object={dummyArray} />
              </ul>
              <button className="shadow-md mt-3 bg-[var(--active-color)] text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] flex gap-2 items-center rounded-full px-4 text-sm font-semibold border py-2">
                Get Free Counselling
              </button>
            </div>
            <div>
              <img src="/Others/confused.png" alt="" />
            </div>
            <img
              src="/Others/confused-b.png"
              alt=""
              className=" absolute bottom-0 right-2"
            />
          </div>
          {tabActiveTab === "Info" && (
            <>
              <div className="mb-5">
                <h3 className="text-lg font-raleway font-bold mt-3">
                  <span className=" text-[var(--active-color)] ">
                    Eligibility
                  </span>{" "}
                  Criteria
                </h3>
                <ul className="list-disc text-[var(--muted-color)] pl-6 text-sm">
                  <ListMap object={dummyArray} />
                </ul>
              </div>
              <div className="mb-5">
                <h3 className="text-lg font-raleway font-bold mt-3">
                  <span className=" text-[var(--active-color)] ">
                    Documents
                  </span>{" "}
                  Required For Admission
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
              <div className="mb-5">
                <h3 className="text-lg font-raleway font-bold mt-3">
                  Hostel & Mess{" "}
                  <span className=" text-[var(--active-color)] ">
                    Facilities
                  </span>{" "}
                  For Students
                </h3>
                <p className="text-[var(--muted-color)] mb-3 text-sm">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Accusamus minus officiis quis esse facilis corporis eos autem
                  quos tenetur, sunt culpa dolorem eveniet asperiores eius
                  eligendi, enim maiores cupiditate magnam.
                </p>
                <p className=" mb-3 text-sm">
                  1. Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Accusamus minus officiis quis esse facilis corporis eos autem
                  quos tenetur, sunt culpa dolorem eveniet asperiores eius
                  eligendi, enim maiores cupiditate magnam.
                </p>
                <ul className="list-disc text-[var(--muted-color)] pl-6 text-sm">
                  <ListMap object={dummyArray} />
                </ul>
                <p className=" mb-3 text-sm">
                  2. Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Accusamus minus officiis quis esse facilis corporis eos autem
                  quos tenetur, sunt culpa dolorem eveniet asperiores eius
                  eligendi, enim maiores cupiditate magnam.
                </p>
                <ul className="list-disc text-[var(--muted-color)] pl-6 text-sm">
                  <ListMap object={dummyArray} />
                </ul>
              </div>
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
                  College/University{" "}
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
                  src="/Ad_img/college-details-info.png"
                  alt="ads"
                  className="h-full w-full grayscale-[.5] object-cover"
                />
              </div>
              <div className="mb-5 bg-[var(--college-card-bg-color)] px-2 py-3 rounded-lg ">
                <h3 className="text-lg font-raleway font-bold ">
                  Why This College/University Best ?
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
              <div className="mb-5 bg-[var(--college-card-bg-color)] px-2 py-3 rounded-lg ">
                <h3 className="text-lg font-raleway font-bold ">
                  Why Study in National Institute of Technology,Petna ?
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
              <div className="mb-5 bg-[var(--college-card-bg-color)] px-2 py-3 rounded-lg ">
                <h3 className="text-lg font-raleway font-bold ">
                  Student life : Hostel & Facilities !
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

      {tabActiveTab === "Admissions" && (
        <>
          <div className="mb-5">
            <h3 className="text-lg font-raleway font-bold mt-3">
              <span className=" text-[var(--active-color)] ">Eligibility</span>{" "}
              Criteria
            </h3>
            <ul className="list-disc text-[var(--muted-color)] pl-6 text-sm">
              <ListMap object={dummyArray} />
            </ul>
          </div>
          <div className="mb-5">
            <h3 className="text-lg font-raleway font-bold mt-3">
              <span className=" text-[var(--active-color)] ">Documents</span>{" "}
              Required For Admission
            </h3>
            <p className="text-[var(--muted-color)] mb-3 text-sm">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus
              minus officiis quis esse facilis corporis eos autem quos tenetur,
              sunt culpa dolorem eveniet asperiores eius eligendi, enim maiores
              cupiditate magnam.
            </p>
            <ul className="list-disc text-[var(--muted-color)] pl-6 text-sm">
              <ListMap object={dummyArray} />
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-raleway font-bold mt-3">
              <span className=" text-[var(--active-color)] ">Admission</span>{" "}
              Process
            </h3>
            <p className="text-[var(--muted-color)] mb-3 text-sm">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus
              minus officiis quis esse facilis corporis eos autem quos tenetur,
              sunt culpa dolorem eveniet asperiores eius eligendi, enim maiores
              cupiditate magnam.
            </p>
            <MajorTimeLine object={admissionProcess} />
          </div>
          <div className="py-3 px-2 my-5 rounded-lg bg-[var(--college-card-bg-color)]">
            <MajorTable tableData={nitPatnaDetails} />
          </div>
          <div className="py-3 px-2 my-5 rounded-lg bg-[var(--college-card-bg-color)]">
            <MajorTable tableData={eligibleByCourse} />
          </div>
          <div className="py-3 px-2 my-5 rounded-lg bg-[var(--college-card-bg-color)]">
            <MajorTable tableData={seatIntakeByCourse} />
          </div>
          <div className="py-3 px-2 my-5 rounded-lg bg-[var(--college-card-bg-color)]">
            <h1 className="text-lg md:text-xl mb-3 font-raleway font-bold">
              How can I prepare for admission to NIT Patna
            </h1>
            <p className="text-sm text-[var(--muted-color)] mb-3">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Natus
              maxime magnam vero! Quaerat fugit laborum commodi nemo harum,
              recusandae nisi? Molestias praesentium quam quisquam ex tempore
              dolorum saepe fugit modi repellat reprehenderit facilis assumenda,
              deserunt perspiciatis consequatur iusto laudantium officia nisi.
              Pariatur aliquid officiis, voluptatum atque deserunt ea ducimus
              ut!
            </p>
            <ul className=" mt-3 list-disc pl-6 text-sm text-[var(--muted-color)]">
              <ListMap object={dummyArray} />
            </ul>
          </div>
        </>
      )}
      {tabActiveTab === "Placement" && <>
        <div className="py-3 px-2 my-5 rounded-lg bg-[var(--college-card-bg-color)]">
            <MajorTable tableData={placementHighlight} />
          </div>
          <div className="py-3 px-2 my-5 rounded-lg bg-[var(--college-card-bg-color)]">
            <MajorTable tableData={branchWisePackage} />
          </div>
          <div className="py-3 px-2 my-5 rounded-lg bg-[var(--college-card-bg-color)]">
            <MajorTable tableData={placementComparison} />
          </div>
          <div className="py-3 px-2 my-5 rounded-lg bg-[var(--college-card-bg-color)]">
            <MajorTable tableData={courseWisePlacement} />
          </div>
      </>}
      {tabActiveTab === "Cutoff" && <div className="mb-5"><Chart/></div>}
      {tabActiveTab === "Faculty" && <div>
        <h1 className="text-xl font-bold font-raleway mb-2 ">
        NIT Patna Faculty
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 w-full mb-3 gap-6">
        {facultyData.map((faculty, index) => (
          <FacalityCard key={index} {...faculty} />
        ))}
      </div>
        </div>}
      {/* {tabActiveTab === "Hostel & Campus" && <div>Hostel & Campus</div>} */}
      {tabActiveTab === "Scholarship" && <div className="py-3 px-2 mb-5 rounded-lg bg-[var(--college-card-bg-color)]">
        <MajorTable tableData ={nitPatnaScholarships}/>
        </div>}
      {tabActiveTab === "News" && <div className="grid grid-cols-1 md:grid-cols-2 w-full mb-3 gap-6" >
        {
            nitPatnaNews.map((news, index) => (
              <NewsCard key={index} object={news} />
            ))
  
        }
        </div>}

      {tabActiveTab !== "Review" && (
        <>
          <div className="w-full h-[300px] rounded-lg overflow-hidden ">
            <ReactPlayer
              width="100%"
              height="100%"
              url={"https://youtu.be/crNiCs7JXPw?si=4vPJcQC0I2BPRuku"}
              config={{
                youtube: {
                  playerVars: { showinfo: 1 },
                },
              }}
              controls
            />
          </div>
          <div className=" my-5">
            <ImageGallery />
          </div>
        </>
      )}

      {tabActiveTab === "Placement" && 
        <RecentPlacedCard />}

      <div className="bg-gradient-to-r from-[var(--color1)] to-[var(--color2)] my-5 relative flex justify-between rounded-lg p-3">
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
          <img src="/Others/apply-college.png" alt="" className="-mb-3 pt-3" />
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
        {collegeFeatures.map((feature, index) => (
          <CollegeFeaturesCard key={index} object={feature} />
        ))}
      </div>

      <div className="flex flex-col gap-5 my-5">
        {collegeReviewCards.map((review, index) => (
          <CollegeReviews key={index} object={review} />
        ))}
      </div>
      { (tabActiveTab === 'Review') && <CommentForm />}
    


      <div className="py-3 px-2 mt-5 rounded-lg bg-[var(--college-card-bg-color)]">
        <h3 className="text-lg font-raleway mb-3 font-extrabold ">
          FAQ&apos;s About JEE Mains !
        </h3>
        <MajorAccordion object={nitPatnaFAQs} />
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

export default CollegeDetailsTabContent;
