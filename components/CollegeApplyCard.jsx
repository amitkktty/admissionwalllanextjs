import Link from "next/link";

// const object = {
//   approved_by: "ISTE, IE, IEEE, AIMA",
//   banner: "/uploads/college/Sandip University_banner.jpg",
//   city_name: "Madhubani",
//   college_name: "Sandip University",
//   courses: [
//     {},
//     {},
//     {},
//     {},
//     {},
//     {},
//     {},
//     {},
//     {},
//     {},
//     {},
//     {},
//     {},
//     {},
//     {},
//     {},
//     {},
//     {},
//     {},
//     {},
//     {},
//     {},
//   ],
//   display_rank: "3",
//   established_year: "2017",
//   fee: "1.03 Lakhs - 1.38 L",
//   fee_duration: "1st Yr Fees:",
//   id: "37",
//   logo: "/uploads/college/Sandip University_logo.jpg",
//   naac_grade: "NA",
//   popular_courses: "B.Tech, MBA and Diploma courses",
//   popular_name: "Sandip University",
//   recognized_by: "UGC, AIU, EPSI, CII",
//   state_name: "Bihar",
//   type_of_institute: "Private University",
// };
const CollegeApplyCard = ({ object }) => {
  const image_base_url = process.env.NEXT_PUBLIC_IMAGE_URL;

  function removeDoubleQuotes(input) {
    if (!input) return "";
    const strInput = String(input);
    if (strInput.includes('"')) return strInput.replace(/"/g, "");
    return strInput;
  }

  return (
    <div className="p-2 rounded-md  max-w-full bg-white">
      <div className=" relative overflow-hidden aspect-[2/1] rounded-md">
        <img
          className=" absolute size-full top-0 left-0 object-cover"
          src={image_base_url + removeDoubleQuotes(object.banner)}
          alt={removeDoubleQuotes(object.college_name)}
        />
        <div className=" absolute top-0 left-0 size-full bg-[var(--banner-bg-color)]">
          <Link href={`/college_details${object.id+'-'+removeDoubleQuotes(object.college_name)}`} className="flex p-2 gap-2 items-center">
            <img
              className="size-12 rounded-full object-contain "
              src={image_base_url + removeDoubleQuotes(object.logo)}
              alt={object.college_name}
            />
            <div>
              <h2 className="text-[16px] font-semibold leading-4 text-white ">
                {object.college_name}
              </h2>
              <p className="text-white text-sm mt-1">
                {removeDoubleQuotes(object.city_name)} |{" "}
                {removeDoubleQuotes(object.established_year)}
              </p>
            </div>
          </Link>
          <div className=" absolute w-full bottom-2 flex justify-between items-center left-2 pr-4 ">
            <button className="bg-[#ffffff52] transition-all duration-200 ease-in-out py-[2px] px-2 text-white ring-1 ring-white hover:bg-white hover:text-[var(--active-color)] rounded-full text-xs">
              Fee {removeDoubleQuotes(object.fee)}
            </button>
            <Link
              href={`/college_details/${
                object.id +
                "-" +
                removeDoubleQuotes(object.college_name) +
                "?active=CourseFee"
              }`}
              className="bg-[#ffffff52] transition-all duration-200 ease-in-out py-[2px] px-2 text-white ring-1 ring-white hover:bg-white hover:text-[var(--active-color)] rounded-full text-xs"
            >
              {object.courses.length} <span>Courses</span>
            </Link>
          </div>
        </div>
      </div>
      <Link
        href={`/apply?id=${object.id}`}
        className="bg-[var(--active-color)] mt-3 text-white hover:bg-white hover:text-[var(--active-color)] border hover:border-[var(--active-color)] block text-center py-2 rounded-md text-sm transition-all duration-200 ease-in-out"
      >
        Apply Now
      </Link>
    </div>
  );
};

export default CollegeApplyCard;
