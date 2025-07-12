"use client";
import dynamic from "next/dynamic";

// Dynamically import components without loading state
const BlogListingCard = dynamic(() => import("@/components/BlogListingCard"));
const CustomLoading = dynamic(() => import("@/components/CustomLoading"));
const AskQuestionSection = dynamic(() =>
  import("@/components/MajorComponents/AskQuestionSection")
);
const CommentForm = dynamic(() =>
  import("@/components/MajorComponents/CommentForm")
);
const MajorAccordion = dynamic(() =>
  import("@/components/MajorComponents/MajorAccordion")
);
const News = dynamic(() => import("@/components/MajorComponents/News"));
const MajorPagination = dynamic(() => import("@/components/MajorPagination"));
const NoResultFound = dynamic(() => import("@/components/NoResultFound"));
const SmButton = dynamic(() => import("@/components/SmButton"));
const SearchDropdown = dynamic(() =>
  import("@/components/test/SearchDropdown")
);
const TrendingCourses = dynamic(() => import("@/components/TrendingCourses"));
const TrendingExams = dynamic(() => import("@/components/TrendingExams"));

// Regular imports for hooks and icons that don't need dynamic loading
import useAppStore from "@/Store/useAppStore";
import { useEffect, useState } from "react";
import { AiOutlineClear } from "react-icons/ai";
import { BiSliderAlt } from "react-icons/bi";
import { FiFilter } from "react-icons/fi";
import { VscGitStashApply } from "react-icons/vsc";

const BlogPage = ({ selectedCategory, selectedStream }) => {
  const [isFilterOpen, setFilterOpen] = useState(false);
  const [start, setStart] = useState(0);
  const [end, setEnd] = useState(6);
  const [totalPageNo, setTotalPageNo] = useState(0);
  const [dataCount, setDataCount] = useState(0);

  const [blogsData, setBlogsData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const [selectedFilters, setSelectedFilters] = useState({
    shortBy: "",
    category: selectedCategory,
    stream: selectedStream,
  });

  const handleFilters = (category, value) => {
    setSelectedFilters((prevFilters) => {
      if (prevFilters[category] === value) {
        return {
          ...prevFilters,
          [category]: "",
        };
      }
      return {
        ...prevFilters,
        [category]: value,
      };
    });
  };

  const clearFilters = () => {
    setSelectedFilters({
      shortBy: "",
      category: "",
      stream: "",
    });
  };

  useEffect(() => {
    setIsLoading(true);
    setStart(0);
    setEnd(6);
    const fetchData = async () => {
      try {
        const response = await fetch(
          `https://api.admissionwala.com/api/get-blog-by-category_id-exam_id?key=123456&stream_id=${
            selectedFilters.stream
          }&category_id=${selectedFilters.category}&short_by=${
            selectedFilters.shortBy
          }&start=${0}&end=${6}`
        );
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const result = await response.json();
        setBlogsData(result.data);
        setDataCount(result.total_count);
        setTotalPageNo(Math.ceil(result.total_count / 6));
      } catch (error) {
        console.error("Error fetching data:", error);
      }
      setIsLoading(false);
    };
    fetchData();
  }, [selectedFilters]);

  const isAnyFilterSelected =
    selectedFilters.shortBy !== "" ||
    selectedFilters.category !== "" ||
    selectedFilters.stream !== "";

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

  const {
    fetchBlogCategory,
    blogCategories,
    fetchExams,
    exams,
    fetchBlogFilter,
    blogFilter,
    fetchStream,
    stream,
  } = useAppStore();

  useEffect(() => {
    if (stream.length === 0) {
      fetchStream();
    }

    if (blogCategories.length === 0) {
      fetchBlogCategory();
    }

    if (blogFilter.length === 0) {
      fetchBlogFilter();
    }

    if (exams.length === 0) {
      fetchExams();
    }
  }, [stream, blogCategories, blogFilter, exams]);

  useEffect(() => {
    setIsLoading(true);
    const fetchData = async () => {
      try {
        const response = await fetch(
          `https://api.admissionwala.com/api/get-blog-by-category_id-exam_id?key=123456&stream_id=${selectedFilters.stream}&category_id=${selectedFilters.category}&short_by=${selectedFilters.shortBy}&start=${start}&end=${end}`
        );
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const result = await response.json();
        // console.log('blogsDataFetch',result)
        setBlogsData(result.data);
        setDataCount(result.total_count);
        setTotalPageNo(Math.ceil(result.total_count / 6));
      } catch (error) {
        console.error("Error fetching data:", error);
      }
      setIsLoading(false);
    };

    fetchData();
  }, []);

  const handlePageChange = (pageNumber) => {
    setStart((pageNumber - 1) * 6);
    setEnd(Math.min(pageNumber * 6, dataCount));
  };

  useEffect(() => {
    setIsLoading(true);
    const fetchData = async () => {
      try {
        const response = await fetch(
          `https://api.admissionwala.com/api/get-blog-by-category_id-exam_id?key=123456&stream_id=${selectedFilters.stream}&category_id=${selectedFilters.category}&short_by=${selectedFilters.shortBy}&start=${start}&end=${end}`
        );
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const result = await response.json();
        setBlogsData(result.data);
        setDataCount(result.total_count);
        setTotalPageNo(Math.ceil(result.total_count / 6));
      } catch (error) {
        console.error("Error fetching data:", error);
      }
      setIsLoading(false);
    };
    fetchData();
  }, [start, end]);

  return (
    <>
      <div className="bg-[var(--active-color)] ">
        <div className=" both-side-padding !container mx-auto ">
          <div className="flex flex-col py-5 md:py-0 md:flex-row md:justify-between h-full items-center text-white gap-3">
            <h1 className="md:text-[27px] text-[20px] font-raleway font-bold">
              Our Blogs
            </h1>
            <div className="hidden md:block">
              <img
                loading="lazy"
                src="/Others/exam.png"
                alt=""
                className="h-[150px]"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="both-side-padding overflow-visible !container mx-auto">
        <div className="flex md:gap-5">
          <div
            className={`${
              isFilterOpen
                ? "fixed bg-white  top-0 left-0 h-screen w-screen z-50"
                : "hidden"
            } md:h-full md:bg-transparent md:block md:max-h-[calc(100vh-93px)] overflow-hidden overflow-y-auto pt-3 md:sticky md:top-[93px] md:z-10 md:w-[30%]  lg:w-[25%]`}
          >
            <div className="flex justify-between fixed md:static w-full left-0 px-2 md:px-2 z-10 bottom-0 gap-2 md:mb-2">
              <p className="font-semibold items-center hidden md:flex gap-1">
                <FiFilter className="text-2xl text-[var(--active-color)]" />
                Filters
              </p>

              {isAnyFilterSelected && (
                <button
                  onClick={clearFilters}
                  className="flex md:hover:underline py-4 md:py-0 border md:border-none md:text-red-500 md:font-semibold bg-slate-200 my-2 md:my-0 hover:bg-slate-100 md:bg-transparent md:hover:bg-transparent w-full justify-center md:justify-end rounded-lg items-center gap-2 text-[var(--active-color)]"
                >
                  <AiOutlineClear /> Clear all
                </button>
              )}
            </div>

            <div className="bg-[var(--college-card-bg-color)] py-2 rounded-lg">
              <h2 className="font-bold text-xl px-2">Short By</h2>
              <div className=" flex flex-wrap gap-1 mt-3 px-2">
                {blogFilter.map((item, index) => (
                  <span key={index}>
                    <SmButton
                      object={item.blog_filter_name}
                      isreturn
                      onClickC={() => handleFilters("shortBy", item.id)}
                      className={`hover:bg-[var(--bg-light-color)] ${
                        selectedFilters.shortBy === item.id &&
                        "text-white bg-[var(--active-color)] hover:bg-[var(--active-color)] cursor-default"
                      }`}
                    />
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-[var(--college-card-bg-color)] mt-4 py-2 rounded-lg">
              <h2 className="font-bold text-xl px-2">Category</h2>
              <div className=" flex flex-wrap gap-1 mt-3 px-2">
                {blogCategories.length > 0 ? (
                  blogCategories.map((item) => (
                    <span key={item.id}>
                      <SmButton
                        object={item.name}
                        isreturn
                        onClickC={() => handleFilters("category", item.id)}
                        className={`hover:bg-[var(--bg-light-color)] ${
                          selectedFilters.category === item.id &&
                          "text-white bg-[var(--active-color)] hover:bg-[var(--active-color)] cursor-default"
                        }`}
                      ></SmButton>
                    </span>
                  ))
                ) : (
                  <p>Loading categories...</p>
                )}
              </div>
            </div>

            {/* stream wise filter */}

            <div className="bg-[var(--college-card-bg-color)] mt-4 py-2 rounded-lg">
              <h2 className="font-bold text-xl px-2">Stream</h2>

              <div className=" flex flex-wrap gap-1 mt-3 px-2">
                {stream.map((item, index) => (
                  <span key={index}>
                    <SmButton
                      object={item.stream_name}
                      isreturn
                      onClickC={() => handleFilters("stream", item.id)}
                      className={`hover:bg-[var(--bg-light-color)] ${
                        selectedFilters.stream === item.id &&
                        "text-white bg-[var(--active-color)] hover:bg-[var(--active-color)] cursor-default"
                      }`}
                    />
                  </span>
                ))}
              </div>
            </div>

            {isFilterOpen && (
              <div
                data-aos="fade-right"
                className="flex justify-between bg-white  fixed md:hidden w-full left-0 px-2 md:px-2 z-10 bottom-0 gap-2 md:mb-2"
              >
                <button
                  onClick={() => setFilterOpen(false)}
                  className="flex md:hidden py-4 border bg-red-600 hover:bg-red-700 text-white my-2 w-full justify-center rounded-lg items-center gap-2"
                >
                  Close
                </button>
                {isAnyFilterSelected && (
                  <button
                    onClick={clearFilters}
                    className="flex md:hover:underline py-4 md:py-0 border md:border-none  md:font-semibold bg-slate-200 my-2 md:my-0 hover:bg-slate-100 md:bg-transparent md:hover:bg-transparent w-full justify-center md:justify-end rounded-lg items-center gap-2 text-[var(--active-color)]"
                  >
                    <AiOutlineClear /> Clear all
                  </button>
                )}

                <button
                  onClick={() => setFilterOpen(false)}
                  className="flex md:hidden py-4 border bg-[var(--active-color)] text-white my-2 w-full justify-center rounded-lg items-center gap-2"
                >
                  <VscGitStashApply /> Apply all
                </button>
              </div>
            )}
          </div>
          <div className=" w-full pt-3 md:w-[70%] lg:w-[75%]">
            <div className="flex gap-1 items-center">
              <SearchDropdown page={"blog"} />
              <div className="bg-white h-10 rounded-sm px-2 text-sm w-fit md:hidden flex justify-center">
                <button
                  onClick={() => setFilterOpen(true)}
                  className="flex items-center h-full py-2 gap-2 font-semibold"
                >
                  <span>Filter</span> <BiSliderAlt className="size-3" />
                </button>
              </div>
            </div>
            {/* <p className=" font-semibold mt-1">Showing <span className="text-[var(--active-color)]">10</span> out of <span className="text-[var(--active-color)]">358</span> Blogs</p> */}
            {isLoading ? (
              <CustomLoading />
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2  gap-6  mt-3">
                  {blogsData.map((item, index) => (
                    <BlogListingCard key={index} object={item} />
                  ))}
                </div>

                {totalPageNo > 1 && (
                  <div className="my-3">
                    <MajorPagination
                      totalPages={totalPageNo}
                      onPageChange={handlePageChange}
                    />
                  </div>
                )}
              </>
            )}
            {!dataCount && !isLoading && <NoResultFound />}
          </div>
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
      <AskQuestionSection />
      <div className=" mt-5 both-side-padding !container mx-auto">
        <h2 className="text-lg mb-5 font-raleway font-bold">Related News</h2>
        <News />
      </div>

      <div className="both-side-padding mt-3 mb-5 !container mx-auto">
        <div className="flex mb-5 flex-col md:flex-row gap-8 justify-between">
          <div className="w-full order-2 md:order-none bg-white border px-2 py-4 md:px-4 rounded-lg h-full">
            <TrendingCourses />
          </div>
          <div className="w-full order-1 border px-2 bg-white py-4 md:px-4 rounded-lg h-full">
            <TrendingExams />
          </div>
        </div>
        <CommentForm />
      </div>
      <div className="both-side-padding mb-5 !container mx-auto">
        <div className="py-3 mt-5 px-2 rounded-lg">
          <h2 className="text-lg mb-5 font-raleway font-bold">
            <span className="">FaQ&apos;S</span> About Blogs
          </h2>
          <MajorAccordion object={faQ} />
          <p className="text-center font-raleway mt-4 text-sm font-semibold text-[var(--muted-color)]">
            Did you get your answer?
            <span className="text-[var(--active-color)] cursor-pointer hover:border-b-2 border-[var(--active-color)] ">
              {" "}
              Know More
            </span>
          </p>
        </div>
      </div>
    </>
  );
};

export default BlogPage;
