import Link from "next/link";
import { CgMoreO } from "react-icons/cg";
import { FiHome, FiSearch } from "react-icons/fi";
import { RiGraduationCapLine } from "react-icons/ri";
import { RxUpdate } from "react-icons/rx";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/custom-dropdown-menu";

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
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
  return (
    <div className="min-h-screen ">
      <div className="fixed md:hidden bottom-0 left-0 z-50 w-full rounded-t-lg h-14 bg-[var(--footer-bg-color)] border-t border-white text-white">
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
              {moreMenuItems.map((item, index) => (
                <DropdownMenuItem key={index}>{item}</DropdownMenuItem>
              ))}

              {/* Accordion with "multiple" type - Allows multiple sections to be open */}
              <Accordion type="multiple" className="w-full">
                {/* Colleges Section */}
                <AccordionItem value="colleges" className="border-b-0">
                  <AccordionTrigger className="px-2 h-8 text-sm font-medium rounded-md data-[state=open]:bg-gray-200">
                    Colleges
                  </AccordionTrigger>
                  <AccordionContent className="border-b-0">
                    {colleges.map((college, index) => (
                      <Accordion key={index} type="multiple">
                        <AccordionItem
                          value={college.title}
                          className="border-b-0"
                        >
                          <AccordionTrigger className="px-2 h-8 text-sm font-medium rounded-md">
                            {college.title}
                          </AccordionTrigger>
                          <AccordionContent className="border-b-0">
                            {college.subItems.map((subItem, subIndex) => (
                              <DropdownMenuItem key={subIndex}>
                                <Link
                                  href={subItem.href}
                                  className="text-sm px-3 py-1 block"
                                >
                                  {subItem.title}
                                </Link>
                              </DropdownMenuItem>
                            ))}
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    ))}
                  </AccordionContent>
                </AccordionItem>

                {/* Courses Section */}
                <AccordionItem value="courses" className="border-b-0">
                  <AccordionTrigger className="px-2 h-8 text-sm font-medium rounded-md data-[state=open]:bg-gray-200">
                    Courses
                  </AccordionTrigger>
                  <AccordionContent className="border-b-0">
                    {courses.map((course, index) => (
                      <Accordion key={index} type="multiple">
                        <AccordionItem
                          value={course.title}
                          className="border-b-0"
                        >
                          <AccordionTrigger className="px-2 h-8 text-sm font-medium rounded-md">
                            {course.title}
                          </AccordionTrigger>
                          <AccordionContent className="border-b-0">
                            {course.subItems.map((subItem, subIndex) => (
                              <DropdownMenuItem key={subIndex}>
                                <Link
                                  href={subItem.href}
                                  className="text-sm px-3 py-1 block"
                                >
                                  {subItem.title}
                                </Link>
                              </DropdownMenuItem>
                            ))}
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    ))}
                  </AccordionContent>
                </AccordionItem>

                {/* Exams Section */}
                <AccordionItem value="exams" className="border-b-0">
                  <AccordionTrigger className="px-2 h-8 text-sm font-medium rounded-md data-[state=open]:bg-gray-200">
                    Exams
                  </AccordionTrigger>
                  <AccordionContent className="border-b-0">
                    {exams.map((exam, index) => (
                      <Accordion key={index} type="multiple">
                        <AccordionItem
                          value={exam.title}
                          className="border-b-0"
                        >
                          <AccordionTrigger className="px-2 h-8 text-sm font-medium rounded-md">
                            {exam.title}
                          </AccordionTrigger>
                          <AccordionContent className="border-b-0">
                            {exam.subItems.map((subItem, subIndex) => (
                              <DropdownMenuItem key={subIndex}>
                                <Link
                                  href={subItem.href}
                                  className="text-sm px-3 py-1 block"
                                >
                                  {subItem.title}
                                </Link>
                              </DropdownMenuItem>
                            ))}
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
};

export default Page;
