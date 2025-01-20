
import { MdOutlineFileDownload as IoCloudDownloadOutline } from "react-icons/md";
import { IoGitCompareSharp } from "react-icons/io5";
import { FaRegShareSquare, FaStar } from "react-icons/fa";
const CourseCard = ({object}) => {

  let fee = object.fee;

  if (fee < 100000) {
    fee = `${(fee / 1000).toFixed(1)}K`;
  }else{
    fee = `${(fee / 100000).toFixed(1)} L`;
  }
  return (
    <div className="w-full bg-[var(--college-card-bg-color)] mt-3 shadow-md py-3 rounded-lg border">
      <div className="flex justify-between pb-3 px-3">
        <div>
          <div className="flex justify-between">
          <h2 className="text-lg font-raleway font-bold  capitalize">
            {object.name}
          </h2>
          <div className="md:hidden items-center">
          <p className="flex font-bold font-raleway text-lg gap-1 justify-end items-center">
            <FaStar className="text-yellow-500 text-md" />
            {object.rating}/5
          </p>
          <p className="text-sm whitespace-nowrap font-semibold text-[var(--muted-color)]">
            {object.review} Reviews
          </p>
        </div>
          </div>
          <div className="flex gap-3 flex-wrap whitespace-nowrap mt-3 ">
            <button className="shadow-md hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] rounded-full px-3 text-xs font-semibold border py-1">
              {object.noOfCourse} Courses
            </button>
            <button className="shadow-md hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] rounded-full px-3 text-xs font-semibold border py-1">
              {object.placementPercentage}% Placement
            </button>
            <button className="shadow-md hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] rounded-full px-3 text-xs font-semibold border py-1">
              {object.rank} Rank of 2022
            </button>
            <button className="shadow-md hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] rounded-full px-3 text-xs font-semibold border py-1">
              Exam: {object.entranceExam}
            </button>
          </div>
        </div>
        <div className="hidden md:block  ">
          <p className="flex font-bold font-raleway text-lg gap-1 justify-end items-center">
            <FaStar className="text-yellow-500 text-md" />
            {object.rating}/5
          </p>
          <p className="text-sm whitespace-nowrap font-semibold text-[var(--muted-color)]">
            {object.review} Reviews
          </p>
        </div>
      </div>
      <hr />
      <div className="px-3 pt-2">
        <p className="text-sm font-semibold">
          <span>Specialization : </span>
          <span className="text-[var(--muted-color)]">
            {object.specialization[0]}
          </span>
          
          <span className="text-[var(--active-color)] hover:border-b border-[var(--active-color)] text-sm whitespace-nowrap cursor-pointer"> +{object.specialization.length -1} more</span>
        </p>
        <p className=" text-md font-bold mt-2">Fee: {fee} | Seat : {object.seats}</p>
        <div className="flex whitespace-nowrap flex-wrap gap-3 text-[var(--active-color)] mt-3 ">
            <button className="shadow-md hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] rounded-full px-3 text-xs font-semibold border py-2">
              Fee Details
            </button>
            <button className="shadow-md order-5 md:order-none hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] flex gap-2 items-center rounded-full px-3 text-xs font-semibold border py-1">
              Download Brochure <span className="text-sm"><IoCloudDownloadOutline/></span>
            </button>
            <button className="shadow-md hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] flex gap-2 items-center rounded-full px-3 text-xs font-semibold border py-1">
              Compare <span className="text-sm"><IoGitCompareSharp/></span>
            </button>
            <button className="shadow-md hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] flex gap-2 items-center rounded-full px-3 text-xs font-semibold border py-1">
              Share <span className="text-sm"><FaRegShareSquare/></span>
            </button>
          </div>
      </div>
     
    </div>
  );
};

export default CourseCard;
