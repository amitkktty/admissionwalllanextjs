'use client';
import dynamic from 'next/dynamic';

// Dynamically import components
const ListMap = dynamic(() => import("@/components/ListMap"));
const MajorTable = dynamic(() => import("@/components/MajorComponents/MajorTable"));

// Regular import for useAppStore
import useAppStore from "@/Store/useAppStore";

const ExamDetailsTabContent = ({ examData }) => {
  const dummyArray = [
    "Lorem ipsum dolor sit amet consectetur adipisicing elit",
    "Lorem ipsum dolor sit amet consectetur adipisicing elit",
    "Lorem ipsum dolor sit amet consectetur adipisicing elit",
    "Lorem ipsum dolor sit amet consectetur adipisicing elit",
  ];
  const jeeMainHighlight = {
    heading: "JEE Main Exam Highlights : 2025",
    description:
      "An overview of key statistics and highlights of the JEE Main 2025 exam, including important dates, number of applicants, and top scores.",
    columns: ["Particulars", "Details (2025)"],
    rows: [
      {
        particulars: "Exam Name",
        "details (2025)": "Joint Entrance Examination (JEE) Main",
      },
      {
        particulars: "Conducting Body",
        "details (2025)": "National Testing Agency (NTA)",
      },
      {
        particulars: "Exam Frequency",
        "details (2025)": "Twice a year (January & April sessions)",
      },
      {
        particulars: "Mode of Exam",
        "details (2025)": "Online (Computer-Based Test)",
      },
      { particulars: "Total Applicants", "details (2025)": "11.5 Lakhs" },
      { particulars: "Top Score", "details (2025)": "300/300" },
      { particulars: "Number of 100 Percentilers", "details (2025)": "50" },
      {
        particulars: "Eligibility Criteria",
        "details (2025)":
          "Class 12 pass with Physics, Chemistry, and Mathematics",
      },
      { particulars: "Exam Duration", "details (2025)": "3 hours" },
      {
        particulars: "Total Questions",
        "details (2025)":
          "90 questions (30 each from Physics, Chemistry, Mathematics)",
      },
      { particulars: "Maximum Marks", "details (2025)": "300 marks" },
      {
        particulars: "Marking Scheme",
        "details (2025)": "+4 for correct answers, -1 for incorrect answers",
      },
      {
        particulars: "Application Fee",
        "details (2025)": "₹1,000 for General, ₹500 for SC/ST/PwD",
      },
      {
        particulars: "Exam Dates (January Session)",
        "details (2025)": "15th - 20th January 2025",
      },
      {
        particulars: "Exam Dates (April Session)",
        "details (2025)": "10th - 15th April 2025",
      },
      {
        particulars: "Result Declaration",
        "details (2025)": "Within 7 days after the exam",
      },
      {
        particulars: "Official Website",
        "details (2025)": "https://jeemain.nta.nic.in",
      },
    ],
  };
  const jeeMainEligibility = {
    heading: "JEE Main 2025 Eligibility Criteria",
    description:
      "Detailed eligibility criteria for candidates appearing in JEE Main 2025.",
    columns: ["Criteria", "Details"],
    rows: [
      {
        criteria: "Age Limit",
        details:
          "No age limit; candidates of any age can apply, provided they have passed Class 12 or equivalent in 2023, 2024, or are appearing in 2025.",
      },
      {
        criteria: "Educational Qualification",
        details:
          "Must have passed Class 12 or equivalent exam with Physics, Chemistry, and Mathematics as compulsory subjects.",
      },
      {
        criteria: "Year of Passing",
        details:
          "Candidates who passed Class 12 in 2023 or 2024 or are appearing in 2025 are eligible.",
      },
      {
        criteria: "Number of Attempts",
        details:
          "Candidates can attempt JEE Main for three consecutive years. Two attempts per year are allowed (January and April sessions).",
      },
      {
        criteria: "Minimum Marks",
        details:
          "No specific minimum marks required in Class 12 for JEE Main. However, eligibility for JEE Advanced requires at least 75% aggregate (65% for SC/ST/PwD).",
      },
      {
        criteria: "Subjects Required",
        details:
          "Physics, Chemistry, and Mathematics in Class 12 are mandatory. Additional subject combinations may be required for specific institutes.",
      },
      {
        criteria: "Nationality",
        details:
          "Indian nationals, NRIs, OCIs, PIOs, and foreign nationals are eligible to apply.",
      },
      {
        criteria: "Reservation",
        details:
          "Reservation applies as per Government of India norms: 15% (SC), 7.5% (ST), 27% (OBC-NCL), 10% (EWS), and 5% (PwD).",
      },
      {
        criteria: "Admit Card Requirements",
        details:
          "Candidates must have a valid admit card issued by NTA for the exam session they are appearing in.",
      },
    ],
  };
  const jeeMainSyllabus = {
    heading: "JEE Main 2025 Syllabus",
    description:
      "Detailed syllabus for JEE Main 2025, covering Physics, Chemistry, and Mathematics topics.",
    columns: ["Subject", "Topics", "Subtopics"],
    rows: [
      {
        subject: "Physics",
        topics: "Kinematics",
        // subtopics: "Motion in a Straight Line, Motion in a Plane",
      },
      {
        subject: "Physics",
        topics: "Thermodynamics",
        subtopics: "Laws of Thermodynamics, Carnot Engine, Heat Transfer",
      },
      {
        subject: "Physics",
        topics: "Optics",
        subtopics: "Ray Optics, Wave Optics",
      },
      {
        subject: "Physics",
        topics: "Modern Physics",
        subtopics: "Photoelectric Effect, Atomic Structure, Nuclear Physics",
      },
      {
        subject: "Chemistry",
        topics: "Physical Chemistry",
        subtopics: "States of Matter, Thermodynamics, Chemical Kinetics",
      },
      {
        subject: "Chemistry",
        topics: "Organic Chemistry",
        subtopics: "Hydrocarbons, Aldehydes and Ketones, Biomolecules",
      },
      {
        subject: "Chemistry",
        topics: "Inorganic Chemistry",
        subtopics: "Periodic Table, Coordination Compounds, d-Block Elements",
      },
      {
        subject: "Mathematics",
        topics: "Algebra",
        subtopics: "Complex Numbers, Quadratic Equations, Binomial Theorem",
      },
      {
        subject: "Mathematics",
        topics: "Calculus",
        subtopics: "Limits, Continuity, Differentiation, Integration",
      },
      {
        subject: "Mathematics",
        topics: "Coordinate Geometry",
        subtopics: "Straight Lines, Circles, Parabola, Ellipse, Hyperbola",
      },
      {
        subject: "Mathematics",
        topics: "Vector Algebra",
        subtopics: "Vectors, Scalar and Vector Products, Applications",
      },
    ],
  };
  const examPatternData = {
    heading: "JEE Main Exam Pattern 2025",
    description:
      "An overview of the JEE Main exam pattern for 2025, including the structure, duration, and marking scheme.",
    columns: ["Aspect", "Details"],
    rows: [
      {
        aspect: "Paper Type",
        details: "Computer Based Test (CBT) for Paper 1 and Paper 2",
      },
      {
        aspect: "Mode of Examination",
        details:
          "Online (CBT) for Paper 1 and Paper 2, Offline mode for Paper 2 (Pen and Paper based)",
      },
      { aspect: "Duration", details: "3 hours for each paper (180 minutes)" },
      {
        aspect: "Total Marks",
        details: "300 marks for Paper 1 and Paper 2 each",
      },
      { aspect: "Subjects", details: "Physics, Chemistry, Mathematics" },
      {
        aspect: "Number of Questions",
        details:
          "75 questions (25 each from Physics, Chemistry, and Mathematics)",
      },
      {
        aspect: "Question Type",
        details:
          "Multiple Choice Questions (MCQs) and Numerical Value Based Questions",
      },
      {
        aspect: "Marking Scheme",
        details:
          "For MCQs: +4 for correct answer, -1 for incorrect answer. For Numerical Value Based Questions: +4 for correct answer, no negative marking.",
      },
      {
        aspect: "Paper 1 Sections",
        details:
          "Physics: 25 questions, Chemistry: 25 questions, Mathematics: 25 questions",
      },
      {
        aspect: "Paper 2 (Pen and Paper Based) Sections",
        details:
          "Mathematics: 20 questions, Aptitude Test: 50 questions, Drawing Test: 2 questions",
      },
    ],
  };

  const previousYearPapersData = {
    heading: "JEE Main Previous Year Question Papers",
    description:
      "Access the previous year’s question papers for JEE Main exams. These papers will help you understand the exam format and question types.",
    columns: ["Subject", "Year", "Paper Link"],
    rows: [
      {
        subject: "Physics",
        year: "2024",
        "paper link":
          "https://images.pexels.com/photos/21336456/pexels-photo-21336456/free-photo-of-sage-bushes-in-arid-canyon-in-utah.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load",
      },
      {
        subject: "Chemistry",
        year: "2024",
        "paper link":
          "https://images.pexels.com/photos/21336456/pexels-photo-21336456/free-photo-of-sage-bushes-in-arid-canyon-in-utah.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load",
      },
      {
        subject: "Mathematics",
        year: "2024",
        "paper link":
          "https://images.pexels.com/photos/21336456/pexels-photo-21336456/free-photo-of-sage-bushes-in-arid-canyon-in-utah.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load",
      },
      {
        subject: "Physics",
        year: "2023",
        "paper link":
          "https://images.pexels.com/photos/21336456/pexels-photo-21336456/free-photo-of-sage-bushes-in-arid-canyon-in-utah.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load",
      },
      {
        subject: "Chemistry",
        year: "2023",
        "paper link":
          "https://images.pexels.com/photos/21336456/pexels-photo-21336456/free-photo-of-sage-bushes-in-arid-canyon-in-utah.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load",
      },
      {
        subject: "Mathematics",
        year: "2023",
        "paper link":
          "https://images.pexels.com/photos/21336456/pexels-photo-21336456/free-photo-of-sage-bushes-in-arid-canyon-in-utah.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load",
      },
      {
        subject: "Physics",
        year: "2022",
        "paper link":
          "https://images.pexels.com/photos/21336456/pexels-photo-21336456/free-photo-of-sage-bushes-in-arid-canyon-in-utah.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load",
      },
      {
        subject: "Chemistry",
        year: "2022",
        "paper link":
          "https://images.pexels.com/photos/21336456/pexels-photo-21336456/free-photo-of-sage-bushes-in-arid-canyon-in-utah.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load",
      },
      {
        subject: "Mathematics",
        year: "2022",
        "paper link":
          "https://images.pexels.com/photos/21336456/pexels-photo-21336456/free-photo-of-sage-bushes-in-arid-canyon-in-utah.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load",
      },
      {
        subject: "Physics",
        year: "2021",
        "paper link":
          "https://images.pexels.com/photos/21336456/pexels-photo-21336456/free-photo-of-sage-bushes-in-arid-canyon-in-utah.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load",
      },
      {
        subject: "Chemistry",
        year: "2021",
        "paper link":
          "https://images.pexels.com/photos/21336456/pexels-photo-21336456/free-photo-of-sage-bushes-in-arid-canyon-in-utah.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load",
      },
      {
        subject: "Mathematics",
        year: "2021",
        "paper link":
          "https://images.pexels.com/photos/21336456/pexels-photo-21336456/free-photo-of-sage-bushes-in-arid-canyon-in-utah.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load",
      },
    ],
  };
  const importantDatesData = {
    heading: "JEE Main Important Dates 2025",
    description:
      "Stay updated with the important dates for the JEE Main 2025 examination. These dates include registration, exam dates, and result announcements.",
    columns: ["Event", "Date"],
    rows: [
      { event: "JEE Main Registration Start", date: "December 2024" },
      { event: "JEE Main Registration End", date: "January 2025" },
      { event: "JEE Main Admit Card Release", date: "February 2025" },
      { event: "JEE Main Exam Date (Paper 1)", date: "February 2025" },
      { event: "JEE Main Exam Date (Paper 2)", date: "February 2025" },
      { event: "JEE Main Answer Key Release", date: "March 2025" },
      { event: "JEE Main Result Announcement", date: "March 2025" },
      { event: "JEE Main Counseling Start", date: "April 2025" },
      { event: "JEE Main Counseling End", date: "June 2025" },
      { event: "JEE Main Final Answer Key Release", date: "March 2025" },
      {
        event: "JEE Main Application Form Correction Window",
        date: "January 2025",
      },
      { event: "JEE Main Paper 1 Result Declaration", date: "March 2025" },
      { event: "JEE Main Paper 2 Result Declaration", date: "March 2025" },
      { event: "JEE Main Session 2 Exam Date (Paper 1)", date: "April 2025" },
      { event: "JEE Main Session 2 Exam Date (Paper 2)", date: "April 2025" },
      { event: "JEE Main Session 2 Answer Key Release", date: "May 2025" },
      { event: "JEE Main Session 2 Result Announcement", date: "May 2025" },
      { event: "JEE Main Rank List Declaration", date: "May 2025" },
      { event: "JEE Main Counseling Process for Session 2", date: "June 2025" },
      {
        event: "JEE Main Last Date for Submission of Documents",
        date: "July 2025",
      },
    ],
  };

  const { tabActiveTab } = useAppStore();

  return (
    <>
      {tabActiveTab === "Overview" && (
        <>
          <div className=" px-2 py-3 rounded-lg bg-[var(--college-card-bg-color)] ">
            <h3 className="text-lg font-raleway font-bold">
              About JEE Main Exam 2024
            </h3>
            <p className="text-sm text-[var(--muted-color)] ">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Cmagni
              quia necessitatibus sed incidunt ab cumque velit, libero adipisci
              quisquam neque, voluptatum quis aliquam ipsa ad earum? Amet quod
              molestias repudiandae, asperiores cumque optio vel pariatur odio
              illo. Rerum nulla sed quidem sit expedita. At libero quibusdam
              pariatur ipsum cupiditate amet officiis repellat odit reiciendis,
              magni soluta incidunt, earum fugit, harum voluptatibus est eveniet
              accusamus. Suscipit, voluptas molestiae magni facilis repudiandae,
              saepe cum esse fuga aut eveniet doloribus vitae cupiditate
              consequatur autem, fugit possimus!
            </p>
          </div>
          <div className=" px-2 py-3 my-3 rounded-lg bg-[var(--college-card-bg-color)] ">
            <h3 className="text-lg font-raleway font-bold">
              Latest Updates JEE Main 2024
            </h3>
            <ul className="list-disc pl-6 mt-2 text-sm">
              <ListMap object={dummyArray} />
            </ul>
          </div>
          <div className="px-2 my-3 py-3 rounded-lg bg-[var(--college-card-bg-color)]">
            <MajorTable tableData={jeeMainHighlight} />
          </div>
        </>
      )}
      {tabActiveTab === "Eligibility" && (
        <div className="px-2 py-3 rounded-lg bg-[var(--college-card-bg-color)]">
          <MajorTable tableData={jeeMainEligibility} />
        </div>
      )}
      {tabActiveTab === "Syllabus" && (
        <div className="px-2 py-3 rounded-lg bg-[var(--college-card-bg-color)]">
          <MajorTable tableData={jeeMainSyllabus} />
        </div>
      )}
      {tabActiveTab === "Exam Pattern" && (
        <div className="px-2 my-3 py-3 rounded-lg bg-[var(--college-card-bg-color)]">
          <MajorTable tableData={examPatternData} />
        </div>
      )}
      {tabActiveTab === "Previous Year Papers" && (
        <div className="px-2 my-3 py-3 rounded-lg bg-[var(--college-card-bg-color)]">
          <MajorTable tableData={previousYearPapersData} isDownLoad={true} />
        </div>
      )}
      {tabActiveTab === "Important Date" && (
        <div className="px-2 my-3 py-3 rounded-lg bg-[var(--college-card-bg-color)]">
          <MajorTable tableData={importantDatesData} />
        </div>
      )}
    </>
  );
};

export default ExamDetailsTabContent;
