"use client";
import dynamic from "next/dynamic";

// Dynamically import components
const CollegeFeaturesCard = dynamic(() =>
  import("@/components/CollegeFeaturesCard")
);
const CollegeReviews = dynamic(() => import("@/components/CollegeReviews"));
const Confused = dynamic(() => import("@/components/Confused"));
const CourseListingCard = dynamic(() =>
  import("@/components/CourseListingCard")
);
const FacalityCard = dynamic(() => import("@/components/FacalityCard"));
const ImageGallery = dynamic(() => import("@/components/ImageGallery"));
const Chart = dynamic(() => import("@/components/MajorComponents/Chart"));
const CommentForm = dynamic(() =>
  import("@/components/MajorComponents/CommentForm")
);
const MajorAccordion = dynamic(() =>
  import("@/components/MajorComponents/MajorAccordion")
);
const MajorTable = dynamic(() =>
  import("@/components/MajorComponents/MajorTable")
);
const MajorTimeLine = dynamic(() =>
  import("@/components/MajorComponents/MajorTimeLine")
);
const PlacementStatsCard = dynamic(() =>
  import("@/components/PlacementStatsCard")
);
const PlacementDataVisualizer = dynamic(() =>
  import("@/components/PlacementDataVisualizer")
);
const CollegeDataDisplay = dynamic(() =>
  import("@/components/CollegeDataDisplay")
);
const TopCompaniesSection = dynamic(() =>
  import("@/components/TopCompaniesSection")
);
const ScholarshipSection = dynamic(() =>
  import("@/components/ScholarshipSection")
);
const HostelCampusSection = dynamic(() =>
  import("@/components/HostelCampusSection")
);
const WhyTakeAdmissionSection = dynamic(() =>
  import("@/components/WhyTakeAdmissionSection")
);
const EligibilitySection = dynamic(() =>
  import("@/components/EligibilitySection")
);
const DocumentsRequiredSection = dynamic(() =>
  import("@/components/DocumentsRequiredSection")
);
const AdmissionProcessSection = dynamic(() =>
  import("@/components/AdmissionProcessSection")
);
const ExamsForAdmissionSection = dynamic(() =>
  import("@/components/ExamsForAdmissionSection")
);
const SingleVideoPlayer = dynamic(() =>
  import("@/components/SingleVideoPlayer")
);
const AdBanner = dynamic(() => import("@/components/AdBanner"));
const FacilitiesCard = dynamic(() => import("./FacilitiesCard"));
const PopularCoursesWithPagination = dynamic(() =>
  import("./PopularCoursesWithPagination")
);

// Regular imports for other items
import { Progress } from "@/components/ui/progress";
import useAppStore from "@/Store/useAppStore";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { FaLongArrowAltRight, FaStar } from "react-icons/fa";
import { IoPrint } from "react-icons/io5";
import { MdKeyboardArrowRight, MdOutlineFileDownload } from "react-icons/md";
import { validateCollegeData } from "../../utils/dataHelpers";
import {
  parseArrayFromString,
  removeDoubleQuotes,
  sanitizeEditorHtml,
} from "../helperFuncions";

const CollegeDetailsTabContent = ({ collegeData, faqData }) => {
  const { tabActiveTab, setTabActiveTab } = useAppStore();
  const [viewAll, setViewAll] = useState(false);

  // Safe data extraction with fallbacks - API returns data directly, not nested under 'college'
  const collegeDetails = validateCollegeData(collegeData);
  const collegeCourseDetails = Array.isArray(collegeData?.courses)
    ? collegeData.courses
    : [];
  console.log({ collegeCourseDetails });

  // Helper function to safely get values with better handling
  const safeGet = (value, fallback = "") => {
    if (
      value === null ||
      value === undefined ||
      value === "" ||
      value === "null" ||
      value === "undefined"
    ) {
      return fallback;
    }
    return value;
  };

  function generateUniversityDetails(universityData) {
    // Safely get college name with fallback
    const collegeName =
      removeDoubleQuotes(universityData?.college_name) || "College";
    const highlightKey = `${collegeName.toLowerCase()} highlights`;

    /**
     * Helper function to clean input values:
     * - Removes double quotes
     * - Trims whitespace
     * - Returns an empty string if the input is falsy or empty
     */
    function cleanValue(input) {
      if (!input) return ""; // Return empty string for falsy values
      return String(input).replace(/"/g, "").trim();
    }

    // Format placement packages
    const formatPackage = (value) => {
      if (!value) return "";
      const numValue = parseFloat(value);
      if (isNaN(numValue)) return cleanValue(value);
      // Convert to lakhs if needed
      if (numValue >= 100000) {
        return `₹${(numValue / 100000).toFixed(2)} LPA`;
      }
      return `₹${numValue.toLocaleString()}`;
    };

    // Define the rows with particulars and dynamic values
    const rows = [
      {
        particulars: "Popular Name",
        [highlightKey]: cleanValue(universityData?.popular_name),
      },
      {
        particulars: "Short Name",
        [highlightKey]: cleanValue(universityData?.short_name),
      },
      {
        particulars: "Established Year",
        [highlightKey]: cleanValue(universityData?.established_year),
      },
      {
        particulars: "Type of Institute",
        [highlightKey]: cleanValue(universityData?.type_of_college),
      },
      {
        particulars: "Popular Courses",
        [highlightKey]: cleanValue(universityData?.popular_courses),
      },
      {
        particulars: "Average Placement Package",
        [highlightKey]: formatPackage(universityData?.avg_placement_package),
      },
      {
        particulars: "Highest Placement Package",
        [highlightKey]: formatPackage(
          universityData?.highest_placement_package
        ),
      },
      {
        particulars: "Placement Percentage",
        [highlightKey]: universityData?.placement_percentage
          ? `${universityData.placement_percentage}%`
          : "",
      },
      {
        particulars: "Campus Size",
        [highlightKey]: cleanValue(universityData?.campus_size),
      },
      {
        particulars: "Approved By",
        [highlightKey]: cleanValue(universityData?.approved_by),
      },
      {
        particulars: "Recognized By",
        [highlightKey]: cleanValue(universityData?.recognized_by),
      },
      {
        particulars: "Fee Range",
        [highlightKey]: cleanValue(universityData?.fee_range),
      },
      {
        particulars: "College Locality",
        [highlightKey]: cleanValue(universityData?.college_locality),
      },
      {
        particulars: "Contact Number",
        [highlightKey]:
          cleanValue(universityData?.contact_number) || "+91-9117000077",
      },
      {
        particulars: "NAAC Grade",
        [highlightKey]: cleanValue(universityData?.naac_grade),
      },
      {
        particulars: "Affiliated With",
        [highlightKey]: cleanValue(universityData?.affiliated_with),
      },
      {
        particulars: "State Rank",
        [highlightKey]: universityData?.state_rank
          ? `#${universityData.state_rank}`
          : "",
      },
      {
        particulars: "Exams for Admission",
        [highlightKey]: cleanValue(universityData?.exams_for_admission),
      },
      {
        particulars: "Website",
        [highlightKey]: cleanValue(universityData?.college_website_url),
      },
    ];

    // Filter out rows with empty values in the highlight column
    const filteredRows = rows.filter((row) => row[highlightKey]);

    // Return the structured data with headings and rows
    return {
      heading: `${collegeName} Highlights: ${new Date().getFullYear()}`,
      description: `A comprehensive overview of ${collegeName}'s key features and highlights to assist prospective students in making informed decisions.`,
      columns: ["Particulars", `${collegeName} Highlights`],
      rows: filteredRows,
    };
  }

  // Only generate university details if we have college data
  const universityDetails = collegeDetails?.college_name
    ? generateUniversityDetails(collegeDetails)
    : null;

  // Only create eligibleByCourse if we have actual course data
  const eligibleByCourse =
    collegeCourseDetails && collegeCourseDetails.length > 0
      ? {
          heading: `${
            removeDoubleQuotes(collegeDetails?.college_name) || "College"
          } Eligibility and Fee Structure : 2024`,
          description: `Comprehensive details about the eligibility criteria and annual fee structure for courses offered at ${
            removeDoubleQuotes(collegeDetails?.college_name) || "this college"
          }.`,
          columns: ["Course", "Eligibility Criteria", "Fee (per year)"],
          rows: collegeCourseDetails.map((course) => ({
            course: removeDoubleQuotes(course?.course_name) || "N/A",
            "eligibility criteria":
              removeDoubleQuotes(collegeDetails?.eligibility) ||
              "Check college website",
            "fee (per year)": course?.course_fee
              ? `₹${parseInt(course.course_fee).toLocaleString()}`
              : "Contact college",
          })),
        }
      : null;
  // Only create seatIntakeByCourse if we have actual course data
  const seatIntakeByCourse =
    collegeCourseDetails && collegeCourseDetails.length > 0
      ? {
          heading: `${
            removeDoubleQuotes(collegeDetails?.college_name) || "College"
          } Seat Intake : 2024`,
          description: `Details of seat intake for various courses offered at ${
            removeDoubleQuotes(collegeDetails?.college_name) || "this college"
          } to assist prospective students in understanding the availability of seats.`,
          columns: ["Course", "Seat Intake"],
          rows: collegeCourseDetails.map((course) => ({
            course: removeDoubleQuotes(course?.course_name) || "N/A",
            "seat intake": course?.seat_intake || "Contact college",
          })),
        }
      : null;

  // Removed dummy popularCollegeCards data

  // Removed dummy admissionProcess and collegeFeatures data

  // Removed dummy collegeReviewCards data

  // Removed dummy data arrays and comparison tables

  return (
    <>
      {(tabActiveTab === "Info" || tabActiveTab === "Course & Fee") && (
        <div>
          {tabActiveTab === "Info" && (
            <>
              <div className="relative rounded-md overflow-hidden bg-white p-2">
                <button
                  onClick={() => window.print()}
                  title="Print Page"
                  className=" flex items-center gap-1 text-xs absolute top-0 right-0 px-3 bg-[#000000c2] hover:bg-black  transition-all duration-150 ease-in-out rounded-bl-md   py-1 text-white"
                >
                  Print <IoPrint />
                </button>

                <h3 data-aos="fade-right" className="text-lg  font-bold">
                  About{" "}
                  {removeDoubleQuotes(collegeDetails?.college_name) ||
                    "College"}
                </h3>
                {collegeDetails?.about_college ? (
                  <div className=" mt-1   overflow-hidden">
                    <div
                      className={`prose prose-p:text-sm text-sm mb-2 ${
                        !viewAll && "line-clamp-6"
                      } max-w-none `}
                      dangerouslySetInnerHTML={{
                        __html: sanitizeEditorHtml(
                          collegeDetails.about_college
                        ),
                      }}
                    />
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 mt-2">
                    Information about this college will be updated soon.
                  </p>
                )}

                {collegeDetails?.about_college && (
                  <div
                    className={`absolute  bottom-0 w-full  ${
                      !viewAll &&
                      "bg-gradient-to-t from-white  to-transparent  h-[80%] left-0"
                    }`}
                  >
                    <button
                      onClick={() => setViewAll(!viewAll)}
                      className={` flex justify-center items-center gap-[1px] absolute bottom-[2px] ${
                        viewAll ? "right-2 bottom-2" : "left-[calc(50%-27px)]"
                      } text-xs text-[var(--active-color)] hover:underline font-semibold`}
                    >
                      {viewAll ? "Read Less" : "Read More"}{" "}
                      {viewAll ? (
                        <ChevronUp className="size-4" />
                      ) : (
                        <ChevronDown className="size-4" />
                      )}
                    </button>
                  </div>
                )}
              </div>
              {/* Comprehensive College Data Display */}
              <div className="my-5">
                <CollegeDataDisplay collegeData={collegeDetails} />
              </div>

              {/* Top Companies Section */}
              <div className="my-5">
                <TopCompaniesSection collegeData={collegeDetails} />
              </div>

              {/* Facilities Section */}
              {/* {(collegeDetails?.facilities?.length > 0 || collegeDetails?.facility_name) && (
                <div className="my-5 bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                  <h3 data-aos="fade-right" className="text-xl font-bold flex items-center mb-6">
                    <span className="w-3 h-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-full mr-3"></span>
                    <span className="text-[var(--active-color)]">College</span>{" "}
                    Facilities
                  </h3>

                  <FacilitiesCard object={collegeDetails?.facilities || collegeDetails?.facility_name} />
                </div>
              )} */}

              <AdBanner
                imageUrl="https://shishtechnology.com/images/digital_marketing_services.jpg"
                linkUrl="https://shishtechnology.com/"
                alt="Digital Marketing Services"
              />
              {collegeCourseDetails && collegeCourseDetails.length > 0 && (
                <>
                  {collegeCourseDetails.slice(0, 3).map((course, index) => (
                    <CourseListingCard key={index} object={course} />
                  ))}
                  {collegeCourseDetails.length > 3 && (
                    <div className="flex justify-center items-center">
                      <button
                        onClick={() => setTabActiveTab("Course & Fee")}
                        className="py-2 px-3 text-sm border hover:border-[var(--active-color)] text-[var(--active-color)] bg-white hover:text-white hover:bg-[var(--active-color)] shadow-lg  hover:shadow-[var(--active-color)] font-semibold rounded-lg transition-all duration-200 ease-in-out capitalize"
                      >
                        View All Courses
                      </button>
                    </div>
                  )}
                </>
              )}
            </>
          )}
          {tabActiveTab === "Course & Fee" && (
            <>
              {collegeCourseDetails && collegeCourseDetails.length > 0 ? (
                <>
                  <h3
                    data-aos="fade-right"
                    className="text-lg  font-bold mt-5 mb-3"
                  >
                    {removeDoubleQuotes(collegeDetails?.college_name) ||
                      "College"}{" "}
                    <span className=" text-[var(--active-color)] ">
                      Popular
                    </span>{" "}
                    Courses
                  </h3>
                  {collegeDetails?.short_description && (
                    <p className="text-sm text-[var(--muted-color)] ">
                      {removeDoubleQuotes(collegeDetails.short_description)}
                    </p>
                  )}
                  <PopularCoursesWithPagination object={collegeCourseDetails} />
                </>
              ) : (
                <div className="bg-white p-6 rounded-lg text-center">
                  <p className="text-gray-500">
                    Course information will be updated soon.
                  </p>
                </div>
              )}
            </>
          )}

          {/* <div className="bg-white mt-5 rounded-lg py-3">
            <h3 data-aos="fade-right" className="text-lg  font-bold  px-2">
              Similar{" "}
              <span className=" text-[var(--active-color)] ">Colleges</span>{" "}
            </h3>
            {popularCollegeCards.slice(0, 4).map((college, index) => (
              <span key={index}>
                <PopularCollegeCard object={college} />
              </span>
            ))}
            <div className="flex justify-center mt-5 my-4">
              <Link
                data-aos="fade-up"
                href={`/colleges`}
                className="shadow-md text-[var(--active-color)] border-[var(--active-color)] hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] flex gap-2 items-center rounded-full px-3 text-xs font-semibold border py-2"
              >
                View More{" "}
                <span className="text-sm">
                  <MdKeyboardArrowRight />
                </span>
              </Link>
            </div>
          </div> */}
          {tabActiveTab === "Info" && false && (
            <>
              <AdBanner
                imageUrl="https://shishtechnology.com/images/digital_marketing_services.jpg"
                linkUrl="https://shishtechnology.com/"
                alt="Digital Marketing Services"
              />
              <div className="bg-white px-2 py-3  rounded-lg">
                <h3 data-aos="fade-right" className="text-lg  font-bold">
                  Know More About{" "}
                  <span className=" text-[var(--active-color)] ">
                    NIT Patna
                  </span>
                </h3>
                <p
                  data-aos="fade-up"
                  className="text-sm text-[var(--muted-color)] "
                >
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Cmagni quia necessitatibus sed cumque optio vel pariatur odio
                  illo. Rerribus vitae cupiditate consequatur autem, fugit
                  possimus!
                </p>
                <div
                  data-aos="fade-up"
                  className="flex gap-2  flex-wrap md:gap-3 text-[var(--active-color)] mt-3 "
                >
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

          <Confused />

          {tabActiveTab === "Info" && (
            <>
              {/* Eligibility Criteria */}
              <EligibilitySection collegeData={collegeDetails} />

              {/* Exams for Admission */}
              <ExamsForAdmissionSection collegeData={collegeDetails} />

              {/* Documents Required */}
              <DocumentsRequiredSection collegeData={collegeDetails} />

              {/* Admission Process */}
              <AdmissionProcessSection collegeData={collegeDetails} />
              {/* <div className="mb-5 bg-white px-2 py-3 rounded-lg ">
                <h3 data-aos="fade-right" className="text-lg  font-bold ">
                  colleges/University{" "}
                  <span className=" text-[var(--active-color)] ">
                    Invornment
                  </span>{" "}
                </h3>
                <p
                  data-aos="fade-up"
                  className="text-[var(--muted-color)] mb-3 text-sm"
                >
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Accusamus minus officiis quis esse facilis corporis eos autem
                  quos tenetur, sunt culpa dolorem eveniet asperiores eius
                  eligendi, enim maiores cupiditate magnam.
                </p>
                <ul className="list-disc text-[var(--muted-color)] pl-6 text-sm">
                  <ListMap object={dummyArray} />
                </ul>
              </div> */}
              <AdBanner
                imageUrl="https://shishtechnology.com/images/digital_marketing_services.jpg"
                linkUrl="https://shishtechnology.com/"
                alt="Digital Marketing Services"
              />

              {/* Why Choose Section */}
              <WhyTakeAdmissionSection collegeData={collegeDetails} />

              {/* Admission Process Video */}
              <div className="my-5">
                <SingleVideoPlayer
                  videoUrl={collegeDetails?.youtube_admission_process}
                  title={`${
                    removeDoubleQuotes(collegeDetails?.college_name) ||
                    "College"
                  } Admission Process & Guidance`}
                  titleIcon="📝"
                  titleColor="text-green-900"
                  height="400px"
                  showTitle={true}
                />
              </div>

              {/* College Fest & Cultural Life Video */}
              <div className="my-5">
                <SingleVideoPlayer
                  videoUrl={collegeDetails?.college_fest_video}
                  title="College Fest & Cultural Events"
                  titleIcon="🎭"
                  titleColor="text-purple-900"
                  height="400px"
                  showTitle={true}
                />
              </div>

              {/* <div className="mb-5 bg-white px-2 py-3 rounded-lg ">
                <h3 data-aos="fade-right" className="text-lg  font-bold ">
                  Student life : Hostel & Facilities !
                </h3>
                <p
                  data-aos="fade-up"
                  className="text-[var(--muted-color)] mb-3 text-sm"
                >
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Accusamus minus officiis quis esse facilis corporis eos autem
                  quos tenetur, sunt culpa dolorem eveniet asperiores eius
                  eligendi, enim maiores cupiditate magnam.
                </p>
                <ul className="list-disc text-[var(--muted-color)] pl-6 text-sm">
                  <ListMap object={dummyArray} />
                </ul>
              </div> */}
            </>
          )}
        </div>
      )}

      {tabActiveTab === "Admissions" && (
        <div className="space-y-5">
          {/* Why Choose Section */}
          <WhyTakeAdmissionSection collegeData={collegeDetails} />

          {/* Admission Process Video */}
          <SingleVideoPlayer
            videoUrl={collegeDetails?.youtube_admission_process}
            title={`${
              removeDoubleQuotes(collegeDetails?.college_name) || "College"
            } Admission Process & Guidance`}
            titleIcon="📝"
            titleColor="text-green-900"
            height="400px"
            showTitle={true}
          />

          {/* Eligibility Criteria */}
          <EligibilitySection collegeData={collegeDetails} />

          {/* Exams for Admission */}
          <ExamsForAdmissionSection collegeData={collegeDetails} />

          {/* Documents Required */}
          <DocumentsRequiredSection collegeData={collegeDetails} />

          {/* Admission Process */}
          <AdmissionProcessSection collegeData={collegeDetails} />

          {/* College Highlights Table */}
          {universityDetails && (
            <div className="py-3 px-2 rounded-lg bg-white shadow-sm border border-gray-100">
              <MajorTable tableData={universityDetails} />
            </div>
          )}

          {/* Eligibility & Fee Structure Table */}
          {eligibleByCourse && (
            <div className="py-3 px-2 rounded-lg bg-white shadow-sm border border-gray-100">
              <MajorTable tableData={eligibleByCourse} />
            </div>
          )}

          {/* Seat Intake Table */}
          {seatIntakeByCourse && (
            <div className="py-3 px-2 rounded-lg bg-white shadow-sm border border-gray-100">
              <MajorTable tableData={seatIntakeByCourse} />
            </div>
          )}
        </div>
      )}
      {tabActiveTab === "Placement" && (
        <>
          {/* Enhanced Placement Data Visualizer */}
          <div className="my-5">
            <PlacementDataVisualizer collegeData={collegeDetails} />
          </div>

          {/* Original Placement Statistics Card */}
          <div className="my-5">
            <PlacementStatsCard collegeData={collegeDetails} />
          </div>

          {universityDetails && (
            <div className="py-3 px-2 my-5 rounded-lg bg-white">
              <MajorTable tableData={universityDetails} />
            </div>
          )}
          {collegeDetails?.placement &&
            removeDoubleQuotes(collegeDetails.placement) && (
              <div className="py-3 px-2 my-5 rounded-lg custom-table bg-white">
                <div
                  className=" prose-p:text-lg prose-p:font-semibold prose-table:mt-3"
                  dangerouslySetInnerHTML={{
                    __html: sanitizeEditorHtml(collegeDetails.placement),
                  }}
                />
              </div>
            )}
          {collegeDetails?.placements &&
            removeDoubleQuotes(collegeDetails.placements) && (
              <div className="py-3 px-2 my-5 rounded-lg bg-white">
                <div className="custom-table">
                  <div
                    dangerouslySetInnerHTML={{
                      __html: sanitizeEditorHtml(collegeDetails.placements),
                    }}
                  />
                </div>
              </div>
            )}
          {!collegeDetails?.placement && !collegeDetails?.placements && (
            <div className="py-3 px-2 my-5 rounded-lg bg-white">
              <p className="text-center text-gray-500">
                Placement information will be updated soon.
              </p>
            </div>
          )}
          {/* Removed dummy placement comparison tables */}
        </>
      )}
      {tabActiveTab === "Cutoff" && (
        <div data-aos="fade-up" className="mb-5">
          <Chart />
        </div>
      )}
      {tabActiveTab === "Faculty" && (
        <div>
          {collegeDetails?.faculty_details &&
          parseArrayFromString(collegeDetails.faculty_details)?.length > 0 ? (
            <>
              <h1 data-aos="fade-right" className="text-xl font-bold  mb-3 ">
                {removeDoubleQuotes(collegeDetails?.college_name) || "College"}{" "}
                Faculties
              </h1>
              <div className="grid grid-cols-1 md:grid-cols-3 w-full mb-3 gap-3">
                {parseArrayFromString(collegeDetails.faculty_details).map(
                  (faculty, index) => (
                    <FacalityCard key={index} object={faculty} />
                  )
                )}
              </div>
            </>
          ) : (
            <div className="bg-white p-6 rounded-lg text-center">
              <p className="text-gray-500">
                Faculty information will be updated soon.
              </p>
            </div>
          )}
        </div>
      )}
      {tabActiveTab === "Hostel & Campus" && (
        <div>
          <HostelCampusSection collegeData={collegeDetails} />
        </div>
      )}
      {tabActiveTab === "Scholarship" && (
        <div>
          <ScholarshipSection collegeData={collegeDetails} />
        </div>
      )}
      {/* {tabActiveTab === "News" && (
        <div
          data-aos="fade-up"
          className="grid grid-cols-1 md:grid-cols-2 w-full mb-3 gap-6"
        >
          {nitPatnaNews.map((news, index) => (
            <NewsCard key={index} object={news} className={"h-[320px]"} />
          ))}
        </div>
      )} */}

      {tabActiveTab === "Gallery" && (
        <div className="space-y-5">
          {/* 1. Campus Tour Video */}
          {collegeDetails?.college_video_url && (
            <SingleVideoPlayer
              videoUrl={collegeDetails.college_video_url}
              title={`${
                removeDoubleQuotes(collegeDetails?.college_name) || "College"
              } Campus Tour`}
              titleIcon="🏛️"
              titleColor="text-blue-900"
              height="400px"
              showTitle={false}
              thumbnail={
                collegeDetails?.banner
                  ? removeDoubleQuotes(collegeDetails.banner)
                  : null
              }
            />
          )}
          {/* Image Gallery */}
          {collegeDetails?.gallery &&
            (Array.isArray(collegeDetails.gallery)
              ? collegeDetails.gallery.length > 0
              : collegeDetails.gallery) && (
              <div>
                <ImageGallery data={collegeDetails.gallery} />
              </div>
            )}

          {/* Videos Section */}
          <div className="space-y-5">
            {collegeDetails?.college_video_url && (
              <SingleVideoPlayer
                videoUrl={collegeDetails.college_video_url}
                title={`${
                  removeDoubleQuotes(collegeDetails?.college_name) || "College"
                } Campus Tour`}
                titleIcon="🏛️"
                titleColor="text-blue-900"
                height="400px"
                showTitle={true}
              />
            )}

            {/* 2. College Fest Video */}
            {collegeDetails?.college_fest_video && (
              <SingleVideoPlayer
                videoUrl={collegeDetails.college_fest_video}
                title="College Fest & Cultural Events"
                titleIcon="🎭"
                titleColor="text-purple-900"
                height="400px"
                showTitle={true}
              />
            )}

            {/* 3. Other Videos (Admission Process) */}
            {collegeDetails?.youtube_admission_process && (
              <SingleVideoPlayer
                videoUrl={collegeDetails.youtube_admission_process}
                title={`${
                  removeDoubleQuotes(collegeDetails?.college_name) || "College"
                } Admission Process & Guidance`}
                titleIcon="📝"
                titleColor="text-green-900"
                height="400px"
                showTitle={true}
              />
            )}
          </div>
        </div>
      )}

      {/* Videos for other tabs (Info, Admissions) */}
      {(tabActiveTab === "Info" || tabActiveTab === "Admissions") && (
        <>
          {/* College Campus Tour Video */}
          <div className="my-5">
            <SingleVideoPlayer
              videoUrl={collegeDetails?.college_video_url}
              title={`${
                removeDoubleQuotes(collegeDetails?.college_name) || "College"
              } Campus Tour`}
              titleIcon="🏛️"
              titleColor="text-blue-900"
              height="400px"
              showTitle={true}
              thumbnail={
                collegeDetails?.banner
                  ? removeDoubleQuotes(collegeDetails.banner)
                  : null
              }
            />
          </div>

          {/* College Fest Video */}
          <div className="my-5">
            <SingleVideoPlayer
              videoUrl={collegeDetails?.college_fest_video}
              title="College Fest & Cultural Events"
              titleIcon="🎭"
              titleColor="text-purple-900"
              height="400px"
              showTitle={true}
            />
          </div>

          {/* Admission Process Video */}
          <div className="my-5">
            <SingleVideoPlayer
              videoUrl={collegeDetails?.youtube_admission_process}
              title={`${
                removeDoubleQuotes(collegeDetails?.college_name) || "College"
              } Admission Process & Guidance`}
              titleIcon="📝"
              titleColor="text-green-900"
              height="400px"
              showTitle={true}
            />
          </div>
        </>
      )}

      <div className="bg-gradient-to-r from-[var(--color1)] to-[var(--color2)] my-5 relative flex justify-between rounded-lg p-3">
        <div
          data-aos="fade-rigth"
          className="flex flex-col justify-center md:pl-3"
        >
          <p className="text-sm text-[#ffffffde] uppercase">Mbbs in india</p>
          <h4 className="font-bold  text-xl text-white ">
            Top Government University in India
          </h4>
          <p className="text-sm text-[#ffffffde]">Admission Open 2024-2025</p>

          <button
            data-aos="fade-up"
            data-aos-delay="100"
            className="shadow-md w-fit mt-5 bg-[var(--color2)] text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--color2)] flex gap-2 items-center rounded-full px-4 text-sm font-semibold border border-transparent hover:border-white py-2"
          >
            Apply Now <FaLongArrowAltRight />
          </button>
        </div>
        <div data-aos="fade-left">
          <img
            loading="lazy"
            src="/Others/apply-college.png"
            alt="apply college"
            className="-mb-3 pt-3"
          />
        </div>
      </div>

      <h3 data-aos="fade-right" className="text-lg my-3  font-bold px-2">
        {removeDoubleQuotes(collegeDetails?.college_name) || "College"} Review &
        Rating
      </h3>
      <div className="flex flex-col gap-3 md:flex-row md:gap-5">
        <div
          data-aos="fade-right"
          className="flex justify-center items-center shadow-md aspect-[16/9] h-[130px] rounded-lg bg-white"
        >
          <p className="flex items-center gap-2">
            <FaStar className="text-yellow-500 text-4xl" />
            <span className="text-5xl  font-bold">4.8/5</span>
          </p>
        </div>
        <div
          data-aos="fade-left"
          className="flex-1 text-right px-3 py-3 shadow-md  h-[130px] rounded-lg bg-white"
        >
          <div className="flex gap-3 items-center">
            <p className="flex items-center whitespace-nowrap gap-1">
              <FaStar className="text-yellow-500" />
              <span className="  font-bold">1-2</span>
            </p>
            <Progress value={33} className=" h-3" />
            <p className=" font-bold">854</p>
          </div>
          <div className="flex gap-3 items-center">
            <p className="flex items-center whitespace-nowrap gap-1">
              <FaStar className="text-yellow-500" />
              <span className="  font-bold">2-3</span>
            </p>
            <Progress value={43} className=" h-3" />
            <p className=" font-bold">1024</p>
          </div>
          <div className="flex gap-3 items-center">
            <p className="flex items-center whitespace-nowrap gap-1">
              <FaStar className="text-yellow-500" />
              <span className="  font-bold">3-4</span>
            </p>
            <Progress value={23} className=" h-3" />
            <p className=" font-bold">754</p>
          </div>
          <div className="flex gap-3 items-center">
            <p className="flex items-center whitespace-nowrap gap-1">
              <FaStar className="text-yellow-500" />
              <span className="  font-bold">4-5</span>
            </p>
            <Progress value={83} className=" h-3" />
            <p className=" font-bold">1854</p>
          </div>
        </div>
      </div>
      {/* Removed dummy college features */}
      {tabActiveTab === "Review" && (
        <div className="my-5">
          <CommentForm />
        </div>
      )}

      <div className="py-3 px-2 mt-5 rounded-lg ">
        <h3 data-aos="fade-right" className="text-lg  mb-3 font-extrabold ">
          FAQ&apos;s About JEE Mains !
        </h3>
        <MajorAccordion object={faqData} />
        <p className="text-center  mt-4 text-sm font-semibold text-[var(--muted-color)]">
          Did you get your answer?
          <span className="text-[var(--active-color)] cursor-pointer hover:border-b-2 border-[var(--active-color)] ">
            Know More
          </span>
        </p>
      </div>
      {/* Removed dummy college reviews */}
    </>
  );
};

export default CollegeDetailsTabContent;
