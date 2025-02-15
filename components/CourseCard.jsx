import { MdOutlineFileDownload as IoCloudDownloadOutline } from "react-icons/md";
import { IoGitCompareSharp } from "react-icons/io5";
import { FaRegShareSquare, FaStar } from "react-icons/fa";
import Link from "next/link";
const CourseCard = ({ object }) => {
  function removeDoubleQuotes(input) {
    if (!input) return "";
    const strInput = String(input);
    if (strInput.includes('"')) return strInput.replace(/"/g, "");
    return strInput;
  }

  let fee = parseInt(removeDoubleQuotes(object.fee));

  if (fee < 100000) {
    fee = `${(fee / 1000).toFixed(1)}K`;
  } else {
    fee = `${(fee / 100000).toFixed(1)} L`;
  }
  return (
    <div data-aos='fade-up' className="w-full bg-[var(--college-card-bg-color)] mt-3 py-1 pb-3 rounded-lg">
      <div className="flex justify-between pb-3 px-2">
        <div>
          <div className="flex hover:underline justify-between">
            <Link
              href={`/course_details/${object.id + "-" + removeDoubleQuotes(object.course_name)}`}
              className="text-lg font-bold"
            >
              {removeDoubleQuotes(object.course_name)}
            </Link>
            <div className="md:hidden items-center">
              <p className="flex font-bold  text-lg gap-1 justify-end items-center">
                <FaStar className="text-yellow-500 text-md" />
                {removeDoubleQuotes(object.rating) || 4}/5
              </p>
              <p className="text-sm whitespace-nowrap font-semibold text-[var(--muted-color)]">
                {removeDoubleQuotes(object.review) || "N/A"} Reviews
              </p>
            </div>
          </div>
          <div className="flex justify-between gap-3 flex-wrap whitespace-nowrap mt-3 ">
            <button className="bg-[var(--medium-light-color)] hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] rounded-full px-3 text-xs font-semibold  py-1">
              Duration: {removeDoubleQuotes(object.course_duration)}
            </button>
            <button className="bg-[var(--medium-light-color)]  hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] rounded-full px-3 text-xs font-semibold  py-1">
              Duration: {removeDoubleQuotes(object.mode)}
            </button>
            <button className="bg-[var(--medium-light-color)]  hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] rounded-full px-3 text-xs font-semibold  py-1">
              {removeDoubleQuotes(object.placement_percentage) || "Coming"}%
              Placement
            </button>
            <button className="bg-[var(--medium-light-color)]  hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] rounded-full px-3 text-xs font-semibold  py-1">
              {removeDoubleQuotes(object.nirf_ranking) || "Coming"} Rank of 2022
            </button>
            {/* <button className=" hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] rounded-full px-3 text-xs font-semibold  py-1">
              Exam: {object.entranceExam}
            </button> */}
          </div>
        </div>
        <div className="hidden md:block  ">
          <p className="flex font-semibold  text-md gap-1 justify-end items-center">
            <FaStar className="text-yellow-500 text-md" />
            {removeDoubleQuotes(object.rating) || 4}/5
          </p>
          <p className="text-sm text-[var(--active-color)] whitespace-nowrap font-semibold">
            {removeDoubleQuotes(object.review) || "2000"}{" "}
            <span className="text-xs text-[var(--muted-color)]">Reviews</span>
          </p>
        </div>
      </div>
      <hr />
      <div className="px-3 pt-2">
        <p className="text-sm font-semibold">
          <span>Eligibility : </span>
          <span className="text-[var(--muted-color)] text-xs">
            {removeDoubleQuotes(object.eligibility) || "Coming Soon"}
          </span>
        </p>
        {/* <p className="text-sm font-semibold">
          <span>Specialization : </span>
          <span className="text-[var(--muted-color)]">
            {removeDoubleQuotes(object.specialization[0]) || 'Coming Soon' }
          </span>
          
          <span className="text-[var(--active-color)] hover:border-b border-[var(--active-color)] text-sm whitespace-nowrap cursor-pointer"> +{object.specialization.length -1} more</span>
        </p> */}
        <p className=" text-xs text-[var(--active-color)] mt-1">
          <span className="text-black text-sm font-semibold">Fee:</span> {fee} :{" "}
          {removeDoubleQuotes(object.fee_duration) || "coming soon"}
        </p>
        <div className="flex whitespace-nowrap md:gap-3 text-[var(--active-color)] mt-2 ">
          <button className=" bg-[var(--medium-light-color)] hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] rounded-full px-3 text-xs font-semibold  py-1">
            Fee Details
          </button>
          <button className="bg-[var(--medium-light-color)]  order-5 md:order-none hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] flex gap-2 items-center rounded-full px-3 text-xs font-semibold py-1">
            Download Brochure{" "}
            <span className="text-sm">
              <IoCloudDownloadOutline />
            </span>
          </button>
          <button className="bg-[var(--medium-light-color)]  hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] flex gap-2 items-center rounded-full px-3 text-xs font-semibold  py-1">
            Compare{" "}
            <span className="text-sm">
              <IoGitCompareSharp />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
