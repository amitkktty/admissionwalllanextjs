import { formatString, removeDoubleQuotes } from "@/app/helperFuncions";
import Link from "next/link";
import { FaLongArrowAltRight, FaHeart, FaRegHeart } from "react-icons/fa"; // Importing heart icon for wishlist
import { FaCircleCheck } from "react-icons/fa6";
import { IoIosHeartEmpty } from "react-icons/io";

const CourseListingCard = ({ object, gridMode }) => {
  return (
    <div className=" relative">
      <span className={`absolute z-[1] ${gridMode?'md:top-3 md:right-3':'md:top-1 md:right-1'} top-3 right-3 text-2xl  group cursor-pointer text-[var(--active-color)]`}>
        <IoIosHeartEmpty className=" group-hover:hidden " />
        <FaHeart className="hidden group-hover:block" />

      </span>
      <div className={`bg-white mb-3 p-2 rounded-lg flex-col ${!gridMode && "md:flex-row"} flex gap-2`}>
        <div
          className={`flex items-center justify-center w-full rounded-lg h-[150px] ${
            !gridMode && "md:w-[135px] md:aspect-square"
          } bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[var(--college-card-bg-color)] to-[var(--light-color)]`}
        >
          <h3
            className={`text-[var(--active-color)] ${
              object.course_short_name.includes("+") ? "text-lg" : "text-2xl"
            } font-semibold`}
          >
            {removeDoubleQuotes(object.course_short_name)}
          </h3>
        </div>
        <div className="flex-1">
          <Link
            href={`/course/${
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
          <div className="pt-1">
            <p className="text-sm line-clamp-2 pb-4 ">
              {removeDoubleQuotes(object.description) || "Coming Soon"}
            </p>

            <div className="flex justify-end items-center gap-2">
              {/* View Details Button */}
              <Link
                href={`/course/${
                  object.id + "-" + formatString(object.course_name)
                }`}
                className={`w-fit flex-1 md:flex-none group px-2 whitespace-nowrap border hover:border-[var(--active-color)] rounded-lg ${
                  !gridMode && "md:mt-3"
                } hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in-out text-[var(--active-color)] py-2 text-sm  flex items-center gap-2 justify-center`}
              >
                View Details{" "}
                <FaLongArrowAltRight className=" md:-ml-5 md:opacity-0  group-hover:ml-0 group-hover:opacity-100 transition-all ease-in-out duration-200 " />
              </Link>
              <Link
                href={`/course/${
                  object.id + "-" + formatString(object.course_name)
                }`}
                className={`w-fit flex-1 md:flex-none group px-2 whitespace-nowrap border hover:border-[var(--active-color)] rounded-lg ${
                  !gridMode && "md:mt-3"
                } hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in-out text-[var(--active-color)] py-2 text-sm  flex items-center gap-2 justify-center`}
              >
                Enroll Now{" "}
                <FaCircleCheck className=" md:-ml-5 md:opacity-0  group-hover:ml-0 group-hover:opacity-100 transition-all ease-in-out duration-200 " />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseListingCard;
