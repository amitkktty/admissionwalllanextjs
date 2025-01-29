import Link from "next/link";
import { FaLongArrowAltRight } from "react-icons/fa";

const CourseListingCard = ({object,gridMode}) => {
  function removeDoubleQuotes(input) {
    if (!input) return "";
    const strInput = String(input);
    if (strInput.includes('"')) return strInput.replace(/"/g, "");
    return strInput;
  }
  return (
    <div className={`bg-[var(--college-card-bg-color)] mb-3 p-2 border rounded-lg flex-col ${!gridMode && 'md:flex-row'} flex gap-2`}>
      <div className={`flex select-none  items-center justify-center w-full rounded-lg h-[150px] ${!gridMode && 'md:w-[135px] md:aspect-square'} bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[var(--college-card-bg-color)] to-[var(--light-color)]`}>
        <h3 className={`text-[var(--active-color)] ${object.course_short_name.includes("+")?'text-lg':'text-2xl'} font-semibold`}>
          {removeDoubleQuotes(object.course_short_name)}
          
        </h3>
      </div>
      <div className="flex-1">
        <Link href={`/course_details/${object.id + '-' + removeDoubleQuotes(object.course_name)}`} className=" text-lg hover:underline  font-bold">
        {removeDoubleQuotes(object.course_name)}
        </Link>
        <div className={`text-sm pb-2 text-[var(--muted-color)] flex flex-col ${!gridMode && 'md:flex-row md:gap-4'}`}>
          <p>
            <span className="text-black font-semibold">Course Duration :</span>{" "}
            {removeDoubleQuotes(object.duration)}
          </p>
          <p>
            <span className="text-black font-semibold">Average Fees :</span> {removeDoubleQuotes(object.average_fee) || `Coming Soon`}
          </p>
        </div>
        <div className="h-[1px] w-full bg-slate-200"></div>
        <div className="pt-1">
          <p className="text-sm line-clamp-2 pb-4 ">
          {removeDoubleQuotes(object.description) || 'Coming Soon'}
          </p>
          
          <Link href={`/course_details/${object.id + '-' + removeDoubleQuotes(object.course_name)}`} className={`w-full mt-4 border hover:border-[var(--active-color)] rounded-lg ${!gridMode && 'md:mt-3'} hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in-out  text-[var(--active-color)] py-2  text-sm font-semibold flex items-center gap-2 justify-center`}>
            View Details <FaLongArrowAltRight />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CourseListingCard;
