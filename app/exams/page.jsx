import ExamCardsFilled from "@/components/CombinedDetails/ExamCardsFilled";
import MajorFilter from "@/components/MajorComponents/MajorFilter";
import PreviousExamPaperSlider from "@/components/MajorComponents/PreviousExamPaperSlider";
import ShortFilter from "@/components/MajorComponents/ShortFilter";
import SmButton from "@/components/SmButton";

const page = () => {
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
  const previousYearQuestionPapers = [
    {
      id: 1,
      name: "JEE Advanced",
      date: "2024-06-15",
      isNew: true,
    },
    {
      id: 2,
      name: "NEET UG",
      date: "2023-12-10",
      isNew: true,
    },
    {
      id: 3,
      name: "CAT",
      date: "2022-11-25",
      isNew: false,
    },
    {
      id: 4,
      name: "JEE Mains",
      date: "2021-05-20",
      isNew: false,
    },
    {
      id: 5,
      name: "GATE",
      date: "2020-09-30",
      isNew: false,
    },
    {
      id: 6,
      name: "UPSC Prelims",
      date: "2019-03-15",
      isNew: false,
    },
    {
      id: 7,
      name: "UPSC Mains",
      date: "2018-08-10",
      isNew: false,
    },
    {
      id: 8,
      name: "SSC CGL Tier 1",
      date: "2017-12-20",
      isNew: false,
    },
    {
      id: 9,
      name: "SSC CGL Tier 2",
      date: "2016-11-18",
      isNew: false,
    },
    {
      id: 10,
      name: "IBPS PO",
      date: "2015-07-25",
      isNew: false,
    },
  ];

  return (
    <>
      <div className="bg-[var(--active-color)] ">
        <div className=" both-side-padding !container mx-auto ">
          <div className="flex flex-col py-5 md:py-0 md:flex-row md:justify-between h-full items-center text-white gap-3">
            <div className="md:w-[80%]">
              <h1 className="md:text-[27px] text-[20px] font-raleway font-bold">
                List of Exams
              </h1>
            </div>
            <div className="hidden md:block">
              <img loading="lazy" src="/Others/exam.png" alt="" className="h-[150px]" />
            </div>
          </div>
        </div>
      </div>
      <div className="sticky md:hidden top-[55px] z-10 bg-white shadow-md">
        <ShortFilter />
      </div>
      <div className="both-side-padding overflow-visible !container mx-auto">
        <div className="flex md:gap-5">
          <div className=" h-full max-h-[calc(100vh-93px)] overflow-hidden pt-3 sticky top-[93px] z-10 md:w-[30%]  lg:w-[25%]">
            <MajorFilter filterArray={"college"} />
          </div>
          <div className=" w-full pt-1 md:w-[75%]">
            <ExamCardsFilled />

            <div className="px-2 py-3 my-3 border rounded-lg bg-[var(--college-card-bg-color)]">
              <h2 className="text-lg text-[var(--active-color)] font-raleway font-bold capitalize ">
                Trending Courses
              </h2>
              <p className="text-md">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Et,
                adipisci.
              </p>
              <div className="mt-2 flex overflow-hidden overflow-x-auto hide-scroll gap-2  ">
                {trendingCollegeDegrees.map((degree, index) => (
                  <SmButton key={index} object={degree} />
                ))}
              </div>
            </div>
            <div className="px-2 py-3 my-5 border rounded-lg ">
              <h2 className="text-lg text-[var(--active-color)] font-raleway font-bold capitalize ">
                Previous Year Questions Papers
              </h2>
              <p className="text-md">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Et,
                adipisci.
              </p>
              <div className="mt-2 flex overflow-hidden overflow-x-auto hide-scroll gap-2  ">
                {trendingExams.map((degree, index) => (
                  <SmButton key={index} object={"#" + degree} />
                ))}
              </div>
              <div>
                <PreviousExamPaperSlider object={previousYearQuestionPapers} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
