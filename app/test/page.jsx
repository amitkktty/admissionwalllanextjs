import Link from "next/link";
import { CgMoreO } from "react-icons/cg";
import { FiHome, FiSearch } from "react-icons/fi";
import { RiGraduationCapLine } from "react-icons/ri";
import { RxUpdate } from "react-icons/rx";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/custom-dropdown-menu";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";



// Separate objects for Colleges, Courses, and Exams
const colleges = [
  {
    title: "Engineering",
    subItems: [
      { title: "Mechanical", href: "/colleges/engineering/mechanical" },
      { title: "Computer Science", href: "/colleges/engineering/cse" },
      { title: "Electrical", href: "/colleges/engineering/electrical" },
    ],
  },
  {
    title: "Medical",
    subItems: [
      { title: "MBBS", href: "/colleges/medical/mbbs" },
      { title: "Dentistry", href: "/colleges/medical/dentistry" },
    ],
  },
  {
    title: "Business",
    subItems: [
      { title: "MBA", href: "/colleges/business/mba" },
      { title: "Finance", href: "/colleges/business/finance" },
    ],
  },
];

const courses = [
  {
    title: "Science",
    subItems: [
      { title: "Physics", href: "/courses/science/physics" },
      { title: "Chemistry", href: "/courses/science/chemistry" },
    ],
  },
  {
    title: "Commerce",
    subItems: [
      { title: "Accounting", href: "/courses/commerce/accounting" },
      { title: "Business Studies", href: "/courses/commerce/business" },
    ],
  },
];

const exams = [
  {
    title: "Engineering Entrance",
    subItems: [
      { title: "JEE", href: "/exams/engineering/jee" },
      { title: "GATE", href: "/exams/engineering/gate" },
    ],
  },
  {
    title: "Medical Entrance",
    subItems: [
      { title: "NEET", href: "/exams/medical/neet" },
      { title: "AIIMS", href: "/exams/medical/aiims" },
    ],
  },
];

const moreMenuItems = [
  "About Us",
  "Contact Us",
  "Join Us",
  "Boards",
  "Visual Stories",
  "Scholarships",
  "Job Ready Courses",
  "Fill Form",
  "Write Review",
];
const Page = () => {
  // const streams = [
  //   "Engineering",
  //   "Medical",
  //   "Commerce",
  //   "Arts",
  //   "Law",
  //   "Management",
  //   "Design",
  //   "Pharmacy",
  //   "Hotel Management",
  //   "Education",
  // ];

  // const popularLocation = [
  //   "Popular College in Bangalore",
  //   "Popular College in Delhi NCR",
  //   "Popular College in Kolkata",
  //   "Popular College in Pune",
  //   "Popular College in Dehradun",
  //   "Popular College in Bhubaneshwar",
  //   "Popular College in Chennai",
  //   "Popular College in Jaipur",
  //   "Popular College in Punjab",
  //   "Popular College in Haryana",
  // ];
  // const popularExam = [
  //   "JEE MAIN",
  //   "JEE ADVANCE",
  //   "WBJEE",
  //   "MHTCET",
  //   "COMED-K",
  //   "OJEE",
  //   "BCECE",
  //   "CUET",
  //   "PERACET",
  //   "GATE",
  // ];
  // const popularColleges = [
  //   "BIT's- Pilani",
  //   "VIT University- Vellore",
  //   "MAHE- Manipal",
  //   "SRM University- Chennai",
  //   "Bharati Vidyapeeth- Pune",
  //   "Amrita Vishwa Vidyapeetham- Coimbatore",
  //   "KIIT- Bhubaneshwar",
  //   "PES University- Bangalore",
  //   "Narsee Monjee- Mumbai",
  //   "LNMIIT- Jaipur",
  //   "Ramaiah Institute- Bangalore",
  //   "BIT- Mesra, Patna, Jaipur",
  //   "ITER(SOA)- Bhubanershwar",
  //   "Jaypee- Noida",
  //   "IEM- Kolkata",
  //   "MAIT- Delhi",
  //   "MSIT- Delhi",
  //   "RV College- Bangalore",
  //   "DTU- Delhi",
  //   "NSUT- Delhi",
  // ];
  // const ourRecommendedCollege = [
  //   "BIT's- Pilani",
  //   "VIT University- Vellore",
  //   "MAHE- Manipal",
  //   "SRM University- Chennai",
  //   "Bharati Vidyapeeth- Pune",
  //   "Amrita Vishwa Vidyapeetham- Coimbatore",
  //   "GL Bajaj- Gr Noida",
  //   "Haldia Institute- Haldia",
  //   "Techno India Main- Salt Lake",
  //   "Shiv Nadar University, Gr. Noida",
  //   "Thapar Institute- Punjab",
  //   "JSS- Noida",
  //   "BMS College- Bangalore",
  //   "PICT- Pune",
  //   "Galgotias College- Gr Noida",
  //   "Heritage Institute- Kolkata",
  //   "A.K. Garg- Ghaziabad",
  //   "SMVIT- Bangalore",
  //   "GNIOT- Gr Noida",
  //   "MIT- Pune",
  // ];
  // const universityExams = [
  //   "VITEEE 2025",
  //   "BITSAT 2025",
  //   "MANIPAL 2025",
  //   "SRMJEE 2025",
  //   "AEEE 2025",
  //   "BVP CET 2025",
  //   "KIITEE 2025",
  //   "SAAT 2025",
  // ];
  // const popularCourses = [
  //   "B.Tech/ B.E.",
  //   "M.Tech/ M.E.",
  //   "Diploma Engineering",
  //   "B.Tech/ B.E. + M.Tech/ M.E.",
  //   "B.Tech/ B.E. + MBA",
  //   "B.Tech Lateral Entry",
  // ];

  // const categories = [
  //   {
  //     title: "Popular Exams",
  //     items: popularExam,
  //   },
  //   {
  //     title: "University Exams",
  //     items: universityExams,
  //   },
  //   {
  //     title: "Popular Location",
  //     items: popularLocation,
  //   },

  //   {
  //     title: "Popular Courses",
  //     items: popularCourses,
  //   },
  //   {
  //     title: "Popular Colleges",
  //     items: popularColleges,
  //   },
  //   {
  //     title: "Our Recommended Colleges",
  //     items: ourRecommendedCollege,
  //   },
  // ];

  const colleges = [
    {
      name: "Engineering",
      subCategory: [
        {
          name: "Popular Exams",
          url: "exam_details/",

          details: [
            { id: 1, name: "JEE MAIN" },
            { id: 2, name: "JEE ADVANCE" },
            { id: 3, name: "WBJEE" },
            { id: 4, name: "MHTCET" },
            { id: 5, name: "COMED-K" },
            { id: 6, name: "OJEE" },
            { id: 7, name: "BCECE" },
            { id: 8, name: "CUET" },
            { id: 9, name: "PERACET" },
            { id: 10, name: "GATE" },
          ],
        },
        {
          name: "University Exams",
          url: "exam_details/",

          details: [
            { id: 1, name: "VITEEE 2025" },
            { id: 2, name: "BITSAT 2025" },
            { id: 3, name: "MANIPAL 2025" },
            { id: 4, name: "SRMJEE 2025" },
            { id: 5, name: "AEEE 2025" },
            { id: 6, name: "BVP CET 2025" },
            { id: 7, name: "KIITEE 2025" },
            { id: 8, name: "SAAT 2025" },
          ],
        },
        {
          name: "Popular Location",
          url: "colleges?city_id=",
          details: [
            { id: 1, name: "Popular College in Bangalore" },
            { id: 2, name: "Popular College in Delhi NCR" },
            { id: 3, name: "Popular College in Kolkata" },
            { id: 4, name: "Popular College in Pune" },
            { id: 5, name: "Popular College in Dehradun" },
            { id: 6, name: "Popular College in Bhubaneshwar" },
            { id: 7, name: "Popular College in Chennai" },
            { id: 8, name: "Popular College in Jaipur" },
            { id: 9, name: "Popular College in Punjab" },
            { id: 10, name: "Popular College in Haryana" },
          ],
        },
        {
          name: "Popular Courses",
          url: "course_details/",
          details: [
            { id: 1, name: "B.Tech/ B.E." },
            { id: 2, name: "M.Tech/ M.E." },
            { id: 3, name: "Diploma Engineering" },
            { id: 4, name: "B.Tech/ B.E. + M.Tech/ M.E." },
            { id: 5, name: "B.Tech/ B.E. + MBA" },
            { id: 6, name: "B.Tech Lateral Entry" },
          ],
        },
        {
          name: "Popular Colleges",
          url: "college_details/",
          details: [
            { id: 1, name: "BIT's- Pilani" },
            { id: 2, name: "VIT University- Vellore" },
            { id: 3, name: "MAHE- Manipal" },
            { id: 4, name: "SRM University- Chennai" },
            { id: 5, name: "Bharati Vidyapeeth- Pune" },
            { id: 6, name: "Amrita Vishwa Vidyapeetham- Coimbatore" },
            { id: 7, name: "KIIT- Bhubaneshwar" },
            { id: 8, name: "PES University- Bangalore" },
            { id: 9, name: "Narsee Monjee- Mumbai" },
            { id: 10, name: "LNMIIT- Jaipur" },
            { id: 11, name: "Ramaiah Institute- Bangalore" },
            { id: 12, name: "BIT- Mesra, Patna, Jaipur" },
            { id: 13, name: "ITER(SOA)- Bhubanershwar" },
            { id: 14, name: "Jaypee- Noida" },
            { id: 15, name: "IEM- Kolkata" },
            { id: 16, name: "MAIT- Delhi" },
            { id: 17, name: "MSIT- Delhi" },
            { id: 18, name: "RV College- Bangalore" },
            { id: 19, name: "DTU- Delhi" },
            { id: 20, name: "NSUT- Delhi" },
          ],
        },
        {
          name: "Our Recommended Colleges",
          url: "college_details/",
          details: [
            { id: 1, name: "BIT's- Pilani" },
            { id: 2, name: "VIT University- Vellore" },
            { id: 3, name: "MAHE- Manipal" },
            { id: 4, name: "SRM University- Chennai" },
            { id: 5, name: "Bharati Vidyapeeth- Pune" },
            { id: 6, name: "Amrita Vishwa Vidyapeetham- Coimbatore" },
            { id: 7, name: "GL Bajaj- Gr Noida" },
            { id: 8, name: "Haldia Institute- Haldia" },
            { id: 9, name: "Techno India Main- Salt Lake" },
            { id: 10, name: "Shiv Nadar University, Gr. Noida" },
            { id: 11, name: "Thapar Institute- Punjab" },
            { id: 12, name: "JSS- Noida" },
            { id: 13, name: "BMS College- Bangalore" },
            { id: 14, name: "PICT- Pune" },
            { id: 15, name: "Galgotias College- Gr Noida" },
            { id: 16, name: "Heritage Institute- Kolkata" },
            { id: 17, name: "A.K. Garg- Ghaziabad" },
            { id: 18, name: "SMVIT- Bangalore" },
            { id: 19, name: "GNIOT- Gr Noida" },
            { id: 20, name: "MIT- Pune" },
          ],
        },
      ],
    },
    {
      name: "Medical",
      subCategory: [
        {
          name: "Popular Exams",
          url: "exam_details/",
          details: [
            { id: 36, name: "NEET UG" },
            { id: 37, name: "AIIMS MBBS" },
            { id: 38, name: "JIPMER" },
            { id: 39, name: "PGIMER" },
            { id: 40, name: "AFMC" },
          ],
        },
        {
          name: "University Exams",
          url: "exam_details/",
          details: [
            { id: 41, name: "AIIMS" },
            { id: 42, name: "CMC Vellore" },
            { id: 43, name: "JIPMER" },
            { id: 44, name: "AFMC Pune" },
            { id: 45, name: "KMC Manipal" },
          ],
        },
        {
          name: "Popular Location",
          url: "colleges?city_id=",
          details: [
            { id: 46, name: "Delhi" },
            { id: 47, name: "Mumbai" },
            { id: 48, name: "Bangalore" },
            { id: 49, name: "Chennai" },
            { id: 50, name: "Hyderabad" },
          ],
        },
        {
          name: "Popular Courses",
          url: "course_details/",
          details: [
            { id: 51, name: "MBBS" },
            { id: 52, name: "BDS" },
            { id: 53, name: "MD" },
            { id: 54, name: "MS" },
            { id: 55, name: "Nursing" },
          ],
        },
        {
          name: "Popular Colleges",
          url: "college_details/",
          details: [
            { id: 56, name: "AIIMS Delhi" },
            { id: 57, name: "CMC Vellore" },
            { id: 58, name: "JIPMER" },
            { id: 59, name: "AFMC Pune" },
            { id: 60, name: "King George Medical University" },
            { id: 234, name: "Maulana Azad Medical College" },
            { id: 235, name: "Grant Medical College" },
            { id: 236, name: "Bangalore Medical College" },
            { id: 237, name: "GMC Nagpur" },
            { id: 238, name: "Madras Medical College" },
            { id: 239, name: "Kasturba Medical College" },
            { id: 240, name: "Lady Hardinge Medical College" },
            { id: 241, name: "SMS Medical College" },
            { id: 242, name: "MGM Medical College" },
          ],
        },
        {
          name: "Our Recommended Colleges",
          url: "college_details/",
          details: [
            { id: 61, name: "AIIMS Bhopal" },
            { id: 62, name: "AIIMS Bhubaneswar" },
            { id: 63, name: "AIIMS Jodhpur" },
            { id: 64, name: "CMC Ludhiana" },
            { id: 65, name: "KMC Manipal" },
            { id: 243, name: "AIIMS Rishikesh" },
            { id: 244, name: "KLE University" },
            { id: 245, name: "BGS Global Institute of Medical Sciences" },
            { id: 246, name: "JSS Medical College" },
            { id: 247, name: "Dr. D.Y. Patil Medical College" },
            { id: 248, name: "MGM Institute of Health Sciences" },
            { id: 249, name: "Gandhi Medical College" },
            { id: 250, name: "VMMC and Safdarjung Hospital" },
            { id: 251, name: "Andhra Medical College" },
            { id: 252, name: "Indira Gandhi Medical College" },
          ],
        },
      ],
    },
    {
      name: "Management",
      subCategory: [
        {
          name: "Popular Exams",
          url: "exam_details/",
          details: [
            { id: 253, name: "CAT" },
            { id: 254, name: "XAT" },
            { id: 255, name: "GMAT" },
            { id: 256, name: "CMAT" },
            { id: 257, name: "NMAT" },
          ],
        },
        {
          name: "University Exams",
          url: "exam_details/",
          details: [
            { id: 258, name: "IIM Ahmedabad" },
            { id: 259, name: "IIM Bangalore" },
            { id: 260, name: "ISB Hyderabad" },
            { id: 261, name: "IIM Calcutta" },
            { id: 262, name: "XLRI Jamshedpur" },
          ],
        },
        {
          name: "Popular Location",
          url: "colleges?city_id=",
          details: [
            { id: 263, name: "Delhi" },
            { id: 264, name: "Bangalore" },
            { id: 265, name: "Mumbai" },
            { id: 266, name: "Chennai" },
            { id: 267, name: "Hyderabad" },
          ],
        },
        {
          name: "Popular Courses",
          url: "course_details/",
          details: [
            { id: 268, name: "MBA" },
            { id: 269, name: "PGDM" },
            { id: 270, name: "Executive MBA" },
            { id: 271, name: "Business Analytics" },
            { id: 272, name: "Finance" },
          ],
        },
        {
          name: "Popular Colleges",
          url: "college_details/",
          details: [
            { id: 273, name: "IIM Ahmedabad" },
            { id: 274, name: "IIM Bangalore" },
            { id: 275, name: "ISB Hyderabad" },
            { id: 276, name: "XLRI Jamshedpur" },
            { id: 277, name: "SP Jain Institute of Management" },
            { id: 278, name: "FMS Delhi" },
            { id: 279, name: "IIM Lucknow" },
            { id: 280, name: "IIM Kozhikode" },
            { id: 281, name: "IIM Indore" },
            { id: 282, name: "MICA Ahmedabad" },
            { id: 283, name: "XIMB" },
            { id: 284, name: "SJMSOM IIT Bombay" },
            { id: 285, name: "IIM Trichy" },
            { id: 286, name: "NMIMS Mumbai" },
            { id: 287, name: "ISB Mohali" },
          ],
        },
        {
          name: "Our Recommended Colleges",
          url: "college_details/",
          details: [
            { id: 288, name: "IIM Calcutta" },
            { id: 289, name: "IIM Ahmedabad" },
            { id: 290, name: "ISB Hyderabad" },
            { id: 291, name: "IIM Bangalore" },
            { id: 292, name: "XLRI Jamshedpur" },
            { id: 293, name: "SP Jain Institute of Management" },
            { id: 294, name: "FMS Delhi" },
            { id: 295, name: "IIM Lucknow" },
            { id: 296, name: "IIM Kozhikode" },
            { id: 297, name: "IIM Indore" },
            { id: 298, name: "MICA Ahmedabad" },
            { id: 299, name: "XIMB" },
            { id: 300, name: "SJMSOM IIT Bombay" },
            { id: 301, name: "IIM Trichy" },
            { id: 302, name: "NMIMS Mumbai" },
          ],
        },
      ],
    },
    {
      name: "Law",
      subCategory: [
        {
          name: "Popular Exams",
          url: "exam_details/",
          details: [
            { id: 303, name: "CLAT" },
            { id: 304, name: "LSAT" },
            { id: 305, name: "AILET" },
            { id: 306, name: "SLAT" },
            { id: 307, name: "DU LLB" },
          ],
        },
        {
          name: "University Exams",
          url: "exam_details/",
          details: [
            { id: 308, name: "National Law School of India University" },
            { id: 309, name: "NALSAR University of Law" },
            { id: 310, name: "National Law University, Delhi" },
          ],
        },
        {
          name: "Popular Location",
          url: "colleges?city_id=",
          details: [
            { id: 311, name: "Delhi" },
            { id: 312, name: "Bangalore" },
            { id: 313, name: "Hyderabad" },
            { id: 314, name: "Mumbai" },
            { id: 315, name: "Chennai" },
          ],
        },
        {
          name: "Popular Courses",
          url: "course_details/",
          details: [
            { id: 316, name: "BA LLB" },
            { id: 317, name: "LLB" },
            { id: 318, name: "LLM" },
            { id: 319, name: "Corporate Law" },
            { id: 320, name: "Criminal Law" },
          ],
        },
        {
          name: "Popular Colleges",
          url: "college_details/",
          details: [
            { id: 321, name: "NLU Delhi" },
            { id: 322, name: "NALSAR University of Law" },
            { id: 323, name: "National Law School of India University" },
            { id: 324, name: "GNLU Gandhinagar" },
            { id: 325, name: "National Law University, Jodhpur" },
            { id: 326, name: "WBNUJS Kolkata" },
            { id: 327, name: "Symbiosis Law School" },
            { id: 328, name: "ILS Law College" },
            { id: 329, name: "Jindal Global Law School" },
            { id: 330, name: "Amity Law School" },
            { id: 331, name: "Faculty of Law, DU" },
            { id: 332, name: "Indian Institute of Law" },
          ],
        },
        {
          name: "Our Recommended Colleges",
          url: "college_details/",
          details: [
            { id: 333, name: "NLU Delhi" },
            { id: 334, name: "NALSAR University of Law" },
            { id: 335, name: "National Law School of India University" },
            { id: 336, name: "GNLU Gandhinagar" },
            { id: 337, name: "National Law University, Jodhpur" },
            { id: 338, name: "WBNUJS Kolkata" },
            { id: 339, name: "Symbiosis Law School" },
            { id: 340, name: "ILS Law College" },
            { id: 341, name: "Jindal Global Law School" },
            { id: 342, name: "Amity Law School" },
            { id: 343, name: "Faculty of Law, DU" },
            { id: 344, name: "Indian Institute of Law" },
            { id: 345, name: "Rajiv Gandhi National University of Law" },
            { id: 346, name: "Dr. Ram Manohar Lohiya National Law University" },
          ],
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen ">
      {/* <div className=" container both-side-padding mx-auto">
        <MegaDrop />
      </div> */}

      <div className="fixed bottom-0 left-0 z-50 w-full rounded-t-lg h-14 bg-[var(--footer-bg-color)] border-t border-white text-white">
        <div className="grid h-full max-w-lg grid-cols-5 mx-auto font-medium">
          <button
            type="button"
            className="inline-flex flex-col items-center justify-center px-5"
          >
            <FiHome className="text-xl" />
            <span className="text-sm pt-1">Home</span>
          </button>
          <button
            type="button"
            className="inline-flex flex-col bg-[var(--bg-light-color)] rounded-t-lg items-center justify-center px-5"
          >
            <RiGraduationCapLine className="text-xl" />
            <span className="text-sm pt-1">Colleges</span>
          </button>
          <button
            type="button"
            className="inline-flex flex-col items-center justify-center px-5"
          >
            <FiSearch className="text-xl" />
            <span className="text-sm pt-1">Search</span>
          </button>
          <button
            type="button"
            className="inline-flex flex-col items-center justify-center px-5"
          >
            <RxUpdate className="text-xl" />
            <span className="text-sm pt-1">Updates</span>
          </button>

          {/* More Menu with Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger className="outline-none" asChild>
              <button
                type="button"
                className="inline-flex flex-col items-center justify-center px-5"
              >
                <CgMoreO className="text-xl" />
                <span className="text-sm pt-1">More</span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="min-w-[16rem]  max-h-[calc(90dvh)] overflow-y-auto p-2">
              <Accordion type="multiple" className="w-full">
                {/* Colleges Section */}
                <AccordionItem value="colleges" className="border-b-0">
                  <AccordionTrigger className="px-2 h-8 text-sm font-medium rounded-md data-[state=open]:bg-[var(--active-color)] data-[state=open]:text-white">
                    Colleges
                  </AccordionTrigger>
                  <AccordionContent className="border-b-0 bg-slate-100">
                    <MenuAccordion data={colleges} />;
                  </AccordionContent>
                </AccordionItem>

                {/* Courses Section */}
                <AccordionItem value="courses" className="border-b-0">
                  <AccordionTrigger className="px-2 h-8 text-sm font-medium rounded-md data-[state=open]:bg-[var(--active-color)] data-[state=open]:text-white">
                    Courses
                  </AccordionTrigger>
                  <AccordionContent className="border-b-0 bg-slate-100">
                    <MenuAccordion data={colleges} />;
                  </AccordionContent>
                </AccordionItem>

                {/* Exams Section */}
                <AccordionItem value="exams" className="border-b-0 ">
                  <AccordionTrigger className="px-2 h-8 text-sm font-medium rounded-md data-[state=open]:bg-[var(--active-color)] data-[state=open]:text-white">
                    Exams
                  </AccordionTrigger>
                  <AccordionContent className="border-b-0  bg-slate-100">
                    <MenuAccordion data={colleges} />;
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              {/* Accordion with "multiple" type - Allows multiple sections to be open */}
              {moreMenuItems.map((item, index) => (
                <Link key={index} href={"#"} className="hover:underline cursor-pointer">
                  <DropdownMenuItem  className="cursor-pointer">
                    {item}
                  </DropdownMenuItem>
                </Link>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
};

export default Page;
