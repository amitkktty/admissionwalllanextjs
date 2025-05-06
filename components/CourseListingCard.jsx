import { formatString, removeDoubleQuotes } from "@/app/helperFuncions";
import Link from "next/link";
import { FaLongArrowAltRight, FaHeart, FaRegHeart } from "react-icons/fa"; // Importing heart icon for wishlist
import { FaCircleCheck } from "react-icons/fa6";
import { IoIosHeartEmpty } from "react-icons/io";

const CourseListingCard = ({ object, gridMode = false }) => {
  return (
    <div className=" relative">
      <span
        className={`absolute z-[1] ${
          gridMode ? "md:top-3 md:right-3" : "md:top-1 md:right-1"
        } top-3 right-3 text-2xl  group cursor-pointer text-[var(--active-color)]`}
      >
        <IoIosHeartEmpty className=" group-hover:hidden " />
        <FaHeart className="hidden group-hover:block" />
      </span>
      <div
        className={`bg-white  mb-3 p-2 rounded-lg flex-col ${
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
              object?.course_short_name?.includes("+") ||
              object?.course_name?.includes("+")
                ? "text-lg"
                : "text-2xl"
            } font-semibold`}
          >
            {removeDoubleQuotes(object.course_short_name || "")}
          </h3>
        </div>
        <div className="flex-1">
          <Link
            href={`/courses/${
              object.id + "-" + formatString(object.course_name)
            }`}
            className="text-lg hover:underline font-bold"
          >
            {removeDoubleQuotes(object.course_name)}
          </Link>
          <div
            className={`text-sm pb-2 text-[var(--muted-color)] flex flex-col ${
              !gridMode && "md:flex-row md:gap-4"
            }`}
          >
            <p>
              <span className="text-black font-semibold">
                Course Duration :
              </span>{" "}
              {removeDoubleQuotes(object.duration)}
            </p>
            <p>
              <span className="text-black font-semibold">Average Fees :</span>{" "}
              {removeDoubleQuotes(object.average_fee) || `Coming Soon`}
            </p>
          </div>
          <div className="h-[1px] w-full bg-slate-200"></div>
          <div
            className={`pt-1 relative pb-16 md:pb-5 ${gridMode && "md:pb-16"}`}
          >
            <p className="text-sm">
              <span
                className={`!line-clamp-2 md:leading-4 text-[var(--muted-color)]  ${
                  removeDoubleQuotes(object.course_short_description) &&
                  !gridMode
                    ? "md:mb-7"
                    : "md:mb-0"
                } ${
                  removeDoubleQuotes(object.course_short_description) &&
                  gridMode &&
                  "md:mb-12"
                } ${
                  !removeDoubleQuotes(object.course_short_description) &&
                  gridMode &&
                  "md:mb-12"
                }
                
                 relative`}
              >
                <span>
                  {removeDoubleQuotes(object.course_short_description) ||
                    "Coming Soon"}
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
                !removeDoubleQuotes(object.course_short_description) &&
                "md:!-bottom-12"
              } gap-2`}
            >
              <div
                className={`${
                  gridMode ? "flex" : "md:hidden"
                } gap-2 text-xs font-semibold text-[var(--active-color)]`}
              >
                {object.colleges &&
                  object.colleges.length > 0 &&
                  object.colleges.slice(0, 1).map((college, index) => (
                    <Link
                      key={index}
                      href={`/colleges/${college.id + "-" + college.slug}`}
                      className=" hover:underline"
                    >
                      {college.college_name}
                      {object.colleges.length > index + 1 && <span>,</span>}
                    </Link>
                  ))}
                {object.college_count - 2 > 0 && (
                  <Link
                    href={`/colleges?course_id=${object.id}`}
                    //   href={`/courses/${
                    //     object.id + "-" + formatString(object.course_name)
                    //   }?active='colleges'
                    // `}
                  >
                    and{" "}
                    <span className=" underline">
                      <span className="font-bold">
                        {object.college_count + 2}
                      </span>{" "}
                      more
                    </span>
                  </Link>
                )}
              </div>
              {!gridMode && (
                <div className="hidden md:flex gap-2 text-xs font-semibold whitespace-nowrap text-[var(--active-color)]">
                  {object.colleges &&
                    object.colleges.length > 0 &&
                    object.colleges.slice(0, 2).map((college, index) => (
                      <Link
                        key={index}
                        href={`/colleges/${college.id + "-" + college.slug}`}
                        className=" hover:underline"
                      >
                        {college.college_name}
                        {object.colleges.length > index + 1 && <span>,</span>}
                      </Link>
                    ))}
                  {object.college_count > 0 && (
                    <Link
                      href={`/colleges?course_id=${object.id}`}
                      //   href={`/courses/${
                      //     object.id + "-" + formatString(object.course_name)
                      //   }?active='colleges'
                      // `}
                      className="whitespace-nowrap"
                    >
                      and{" "}
                      <span className=" underline ">
                        <span className="font-bold">
                          {object.college_count + 1}
                        </span>{" "}
                        more
                      </span>
                    </Link>
                  )}
                </div>
              )}
              <div className=" flex gap-2 items-center">
                <Link
                  href={`/courses/${
                    object.id + "-" + formatString(object.course_name)
                  }`}
                  className={`w-fit flex-1  group px-2 whitespace-nowrap border hover:border-[var(--active-color)] rounded-lg ${
                    !gridMode && "md:flex-grow-0"
                  } hover:bg-[var(--active-color)] bg-white hover:text-white transition-all duration-200 ease-in-out text-[var(--active-color)] py-2 text-sm  flex items-center gap-2 justify-center`}
                >
                  View Details{" "}
                  <FaLongArrowAltRight className=" md:-ml-5 md:opacity-0  group-hover:ml-0 group-hover:opacity-100 transition-all ease-in-out duration-200 " />
                </Link>
                <Link
                  href={`/courses/${
                    object.id + "-" + formatString(object.course_name)
                  }`}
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
