import { formatString, removeDoubleQuotes } from "@/app/helperFuncions";
import Link from "next/link";
import { FaLongArrowAltRight, FaHeart, FaRegHeart } from "react-icons/fa"; // Importing heart icon for wishlist
import { FaCircleCheck } from "react-icons/fa6";
import { IoIosHeartEmpty } from "react-icons/io";

/**
 * Normalize course data to handle both old and new API structures
 * @param {Object} data - Raw course data from API
 * @returns {Object} Normalized course data
 */
const normalizeCourseData = (data) => {
  if (!data) return {};

  // Check if it's new API structure (has course_short_name) or old structure (has shortName)
  const isNewStructure = data.hasOwnProperty('course_short_name') || data.hasOwnProperty('course_name');

  return {
    id: data.id || null,
    
    // Course names - handle both structures
    shortName: isNewStructure 
      ? data.course_short_name || data.degree_short_name
      : data.shortName,
    
    name: isNewStructure
      ? data.course_name || data.degree_name
      : data.name,
    
    slug: data.slug || '',
    
    // Duration
    duration: isNewStructure
      ? data.course_duration
      : data.duration,
    
    // Mode (new structure)
    mode: data.mode || '',
    
    // Fees - handle both structures
    averageFee: isNewStructure
      ? data.fee_duration 
        ? `${data.fee_duration}` 
        : data.popular_course_fee || null
      : data.averageFee,
    
    // Description
    shortDesc: isNewStructure
      ? data.course_short_description
      : data.shortDesc,
    
    // Degree info (new structure)
    degreeShortName: data.degree_short_name || '',
    degreeName: data.degree_name || '',
    
    // Colleges (old structure)
    colleges: data.colleges || [],
    remaining_colleges: data.remaining_colleges || 0,
    
    // Keep original data for reference
    _original: data,
  };
};

const CourseListingCard = ({ object, gridMode = false }) => {
  // Normalize the data to handle both API structures
  const courseData = normalizeCourseData(object);

  return (
    <div className=" relative mb-3">
      <span
        className={`absolute z-[1] ${
          gridMode ? "md:top-3 md:right-3" : "md:top-1 md:right-1"
        } top-3 right-3 text-2xl  group cursor-pointer text-[var(--active-color)]`}
      >
        <IoIosHeartEmpty className=" group-hover:hidden " />
        <FaHeart className="hidden group-hover:block" />
      </span>
      <div
        className={`bg-white  p-2 rounded-lg flex-col ${
          !gridMode && "md:flex-row"
        } flex gap-2`}
      >
        <div
          className={`flex items-center justify-center w-full rounded-lg h-[150px] ${
            !gridMode && "md:w-[135px] md:aspect-square"
          } bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[var(--college-card-bg-color)] to-[var(--light-color)]`}
        >
          <h3
            className={`text-[var(--active-color)] ${
              courseData?.shortName?.includes("+") ||
              courseData?.name?.includes("+")
                ? "text-lg"
                : "text-2xl"
            } font-semibold`}
          >
            {removeDoubleQuotes(courseData.shortName || courseData.degreeShortName || "")}
          </h3>
        </div>
        <div className="flex-1">
          <Link
            href={`/courses/${courseData.slug || ''}`}
            className="text-lg hover:underline font-bold"
          >
            {removeDoubleQuotes(courseData.name || courseData.degreeName || "Course")}
          </Link>
          <div
            className={`text-sm pb-2 text-[var(--muted-color)] flex flex-col ${
              !gridMode && "md:flex-row md:gap-4"
            }`}
          >
            {courseData.duration && (
              <p>
                <span className="text-black font-semibold">
                  Course Duration :
                </span>{" "}
                {removeDoubleQuotes(courseData.duration)}
              </p>
            )}
            <p>
              <span className="text-black font-semibold">Average Fees :</span>{" "}
              {removeDoubleQuotes(courseData.averageFee) || `Coming Soon`}
            </p>
            {courseData.mode && (
              <p>
                <span className="text-black font-semibold">Mode :</span>{" "}
                {removeDoubleQuotes(courseData.mode)}
              </p>
            )}
          </div>
          <div className="h-[1px] w-full bg-slate-200"></div>
          <div
            className={`pt-1 relative pb-16 md:pb-5 ${gridMode && "md:pb-16"}`}
          >
            <p className="text-sm">
              <span
                className={`!line-clamp-2 md:leading-4 text-[var(--muted-color)]  ${
                  removeDoubleQuotes(courseData.shortDesc) &&
                  !gridMode
                    ? "md:mb-7"
                    : "md:mb-0"
                } ${
                  removeDoubleQuotes(courseData.shortDesc) &&
                  gridMode &&
                  "md:mb-12"
                } ${
                  !removeDoubleQuotes(courseData.shortDesc) &&
                  gridMode &&
                  "md:mb-12"
                }
                
                 relative`}
              >
                <span>
                  {removeDoubleQuotes(courseData.shortDesc) ||
                    "A comprehensive course designed to provide quality education and practical skills."}
                </span>
              </span>
            </p>

              <div
                className={` absolute bottom-0  ${
                  gridMode
                    ? "md:-bottom-0 md:flex-col bg-white"
                    : " md:justify-between md:items-end md:flex-row md:-bottom-2"
                } left-0 right-2 w-full flex flex-col ${
                  !gridMode &&
                  !removeDoubleQuotes(courseData.shortDesc) &&
                  "md:!-bottom-12"
                } gap-2`}
              >
              {courseData.colleges && courseData.colleges.length > 0 && (
                <div
                  className={`${
                    gridMode ? "flex" : "md:hidden"
                  } gap-2 text-xs font-semibold text-[var(--active-color)]`}
                >
                  {courseData.colleges.slice(0, 1).map((college, index) => (
                    <Link
                      key={index}
                      href={`/colleges/${college.slug}`}
                      className=" hover:underline"
                    >
                      {college.name}
                      {courseData.colleges.length > index + 1 && <span>,</span>}
                    </Link>
                  ))}
                  {courseData.remaining_colleges - 2 > 0 && (
                    <Link
                      href={`/colleges?course_id=${courseData.id}`}
                    >
                      and{" "}
                      <span className=" underline">
                        <span className="font-bold">
                          {courseData.remaining_colleges + 2}
                        </span>{" "}
                        more
                      </span>
                    </Link>
                  )}
                </div>
              )}
              {!gridMode && courseData.colleges && courseData.colleges.length > 0 && (
                <div className="hidden md:flex gap-2 text-xs font-semibold whitespace-nowrap text-[var(--active-color)]">
                  {courseData.colleges.slice(0, 2).map((college, index) => (
                    <Link
                      key={index}
                      href={`/colleges/${college.slug}`}
                      className=" hover:underline"
                    >
                      {college.name}
                      {courseData.colleges.length > index + 1 && <span>,</span>}
                    </Link>
                  ))}
                  {courseData.remaining_colleges > 0 && (
                    <Link
                      href={`/colleges?course_id=${courseData.id}`}
                      className="whitespace-nowrap"
                    >
                      and{" "}
                      <span className=" underline ">
                        <span className="font-bold">
                          {courseData.remaining_colleges + 1}
                        </span>{" "}
                        more
                      </span>
                    </Link>
                  )}
                </div>
              )}
              <div className=" flex gap-2 items-center">
                <Link
                  href={`/courses/${courseData.slug || ''}`}
                  className={`w-fit flex-1  group px-2 whitespace-nowrap border hover:border-[var(--active-color)] rounded-lg ${
                    !gridMode && "md:flex-grow-0"
                  } hover:bg-[var(--active-color)] bg-white hover:text-white transition-all duration-200 ease-in-out text-[var(--active-color)] py-2 text-sm  flex items-center gap-2 justify-center`}
                >
                  View Details{" "}
                  <FaLongArrowAltRight className=" md:-ml-5 md:opacity-0  group-hover:ml-0 group-hover:opacity-100 transition-all ease-in-out duration-200 " />
                </Link>
                <Link
                  href={`/courses/${courseData.slug || ''}`}
                  className={`w-fit flex-1  group px-2 whitespace-nowrap border hover:border-[var(--active-color)] rounded-lg ${
                    !gridMode && "md:flex-grow-0"
                  } hover:bg-[var(--active-color)] bg-white hover:text-white transition-all duration-200 ease-in-out text-[var(--active-color)] py-2 text-sm  flex items-center gap-2 justify-center`}
                >
                  Enroll Now{" "}
                  <FaCircleCheck className=" md:-ml-5 md:opacity-0  group-hover:ml-0 group-hover:opacity-100 transition-all ease-in-out duration-200 " />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseListingCard;
