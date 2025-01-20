import ExamCardsFilled from "@/components/CombinedDetails/ExamCardsFilled";
import MajorFilter from "@/components/MajorComponents/MajorFilter";
import PreviousExamPaperSlider from "@/components/MajorComponents/PreviousExamPaperSlider";
import ShortFilter from "@/components/MajorComponents/ShortFilter";
import SmButton from "@/components/SmButton";
import SearchDropdown from "@/components/test/SearchDropdown";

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
  const indianColleges = [
    "Indian Institute of Technology Bombay (IIT Bombay)",
    "Indian Institute of Technology Delhi (IIT Delhi)",
    "Indian Institute of Technology Kanpur (IIT Kanpur)",
    "Indian Institute of Technology Kharagpur (IIT Kharagpur)",
    "Indian Institute of Technology Madras (IIT Madras)",
    "Indian Institute of Technology Roorkee (IIT Roorkee)",
    "Indian Institute of Technology Guwahati (IIT Guwahati)",
    "Indian Institute of Science Bangalore (IISc)",
    "University of Delhi",
    "Banaras Hindu University (BHU)",
    "Jawaharlal Nehru University (JNU)",
    "University of Mumbai",
    "Indian Institute of Management Ahmedabad (IIM Ahmedabad)",
    "Indian Institute of Management Bangalore (IIM Bangalore)",
    "Indian Institute of Management Calcutta (IIM Calcutta)",
    "Indian Institute of Management Lucknow (IIM Lucknow)",
    "Indian Institute of Management Kozhikode (IIM Kozhikode)",
    "Indian Institute of Management Indore (IIM Indore)",
    "Indian Institute of Management Udaipur (IIM Udaipur)",
    "Indian Institute of Management Shillong (IIM Shillong)",
    "Indian Institute of Management Rohtak (IIM Rohtak)",
    "Indian Institute of Management Ranchi (IIM Ranchi)",
    "Indian Institute of Management Trichy (IIM Trichy)",
    "Indian Institute of Management Kashipur (IIM Kashipur)",
    "Indian Institute of Management Bodh Gaya (IIM Bodh Gaya)",
    "University of Calcutta",
    "University of Hyderabad",
    "University of Pune",
    "University of Chennai",
    "University of Kolkata",
    "Jawaharlal Nehru Technological University Hyderabad (JNTU Hyderabad)",
    "Manipal Academy of Higher Education (MAHE)",
    "Birla Institute of Technology and Science (BITS Pilani)",
    "Amity University",
    "Shiv Nadar University",
    "VIT University (VIT Vellore)",
    "Sastra University",
    "National Institute of Technology Trichy (NIT Trichy)",
    "National Institute of Technology Surathkal (NIT Surathkal)",
    "National Institute of Technology Warangal (NIT Warangal)",
    "National Institute of Technology Rourkela (NIT Rourkela)",
    "National Institute of Technology Durgapur (NIT Durgapur)",
    "National Institute of Technology Calicut (NIT Calicut)",
    "National Institute of Technology Jamshedpur (NIT Jamshedpur)",
    "National Institute of Technology Kurukshetra (NIT Kurukshetra)",
    "National Institute of Technology Patna (NIT Patna)",
    "National Institute of Technology Jaipur (NIT Jaipur)",
    "University of Rajasthan",
    "Symbiosis International University",
    "Shree Guru Gobind Singh Tricentenary University",
    "Jamia Millia Islamia",
    "Aligarh Muslim University (AMU)",
    "Tata Institute of Social Sciences (TISS)",
    "National Law School of India University (NLSIU)",
    "National Academy of Legal Studies and Research (NALSAR)",
    "Rajiv Gandhi Institute of Petroleum Technology",
    "Bennett University",
    "Lovely Professional University (LPU)",
    "The Northcap University",
    "The University of Ahmedabad",
    "Dr. Babasaheb Ambedkar Marathwada University",
    "Chandigarh University",
    "Gujarat University",
    "Delhi Technological University (DTU)",
    "Birla Institute of Technology (BIT Mesra)",
    "Indian Agricultural Research Institute (IARI)",
    "Institute of Chemical Technology Mumbai (ICT Mumbai)",
    "Institute of Rural Management Anand (IRMA)",
    "Hindustan Institute of Technology and Science",
    "Jaypee Institute of Information Technology",
    "University of Science and Technology",
    "Indian Institute of Mass Communication (IIMC)",
    "National Institute of Fashion Technology (NIFT)",
    "Sardar Vallabhbhai National Institute of Technology (SVNIT)",
    "University of Madras",
    "Jadavpur University",
    "Techno India University",
    "KIIT University",
    "UPES Dehradun",
    "Birla Institute of Technology, Mesra",
    "School of Planning and Architecture",
    "NIT Delhi",
    "NIT Bhopal",
    "Shivaji University",
    "Dr. Ram Manohar Lohia National Law University",
    "University of Mumbai",
    "Shiv Nadar University",
    "University of Allahabad",
    "Maharashtra Institute of Technology (MIT)",
    "Mysore University",
    "Jain University",
    "Patna University",
    "Sardar Vallabhbhai National Institute of Technology (SVNIT)",
    "IIT Bhubaneswar",
    "IIT Gandhinagar",
    "IIT Jodhpur",
    "IIT Indore",
    "IIT Mandi",
    "IIT Patna",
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
              <img src="/Others/exam.png" alt="" className="h-[150px]" />
            </div>
          </div>
        </div>
      </div>
      <div className="sticky md:hidden top-[75px] z-[1005] bg-white shadow-md">
        <ShortFilter />
      </div>
      <div className="both-side-padding mt-3 !container mx-auto">
        <div className="flex md:gap-5">
          <div className=" w-full md:w-[25%] ">
            <MajorFilter filterArray={"college"} />
          </div>
          <div className=" w-full md:w-[75%]">
            <SearchDropdown items={indianColleges} />
            <div className="flex gap-2 text-xs font-semibold text-[var(--active-color)] mt-1 px-2 ">
              <button className="hover:underline">JeeMain</button>
              <button className="hover:underline">NEET</button>
              <button className="hover:underline">CAT</button>
              <button className="hover:underline">GATE</button>
              <button className="hover:underline">JEE Advanced</button>
            </div>
            <ExamCardsFilled />

            {/* load more button */}
            <div className="flex justify-center mt-5 my-4">
              <button className="py-2 px-3  whitespace-nowrap text-xs  border border-[var(--active-color)] text-[var(--active-color)] hover:text-white hover:bg-[var(--active-color)] hover:shadow-lg hover:shadow-[var(--active-color)] font-raleway font-semibold rounded-lg transition-all duration-200 ease-in-out capitalize ">
                Load More Exmas
              </button>
            </div>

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
