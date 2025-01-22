'use client'
import StarRatings from "react-star-ratings";
import { GoStack } from "react-icons/go";
import { CiLocationOn } from "react-icons/ci";
import Link from "next/link";
// import StarRatings from './react-star-ratings';
const CollegeListingCard = ({ object }) => {
  const image_url = process.env.NEXT_PUBLIC_IMAGE_URL;

  const coloredStars = 8 / 2;
  function removeDoubleQuotes(input) {
    if (!input) return "";
    const strInput = String(input);
    if (strInput.includes('"')) return strInput.replace(/"/g, "");
    return strInput;
  }
  return (
    <div className="mb-3 relative  border rounded-lg p-3">

    
      <div className=" absolute top-0 right-0">
        <p className="pt-1">
          
          <img src={`/naac-rating-image/${object.naac_grade.toUpperCase()}.png`} alt="" className="h-8 md:h-10  " />
        </p>
      </div>
      <div className="flex gap-3">
        <div>
          <img
            src={image_url+object.logo}
            alt={object.college_name}
            className="h-[50px] w-[50px] rounded-full object-contain"
          />
        </div>
        <div className="flex-1">
          <Link href={`college_details/${object.id+'-'+object.college_name}`} className="text-lg md:mr-[45px] hover:underline underline-[var(--active-color)] text-[var(--active-color)] font-raleway font-bold ">
            {removeDoubleQuotes(object.college_name)}
          </Link>

          <div className="flex flex-wrap gap-1 text-sm font- text-[var(--muted-color)]">
            <p className="flex capitalize gap-1 items-center"><CiLocationOn/> {object.city_name || 'Comming Soon'} |</p>
            <p>Estd. - {object.established_year || 'Comming Soon'}</p>
          </div>
          <div className="flex mt-1 flex-wrap md:gap-3 text-xs font-raleway text-[var(--muted-color)]">
            <p className="">
              Approved - {removeDoubleQuotes(object.approved_by) || 'Comming Soon'} <span className=" px-2">|</span> Recognized by - {removeDoubleQuotes(object.recognized_by) || 'Comming Soon'}
            </p>
            <span className="hidden md:block">|</span> <p>Type of - {object.type_of_institute}</p>
          </div>
          <div className=" text-sm mt-3 font-raleway font-semibold text-[var(--muted-color)]">
            <p className="flex items-center gap-1">
              <StarRatings
                rating={coloredStars}
                starRatedColor="#FFB800"
                starDimension="20px"
                starSpacing="1px"
              />
              8/10
            </p>
            <p className="flex gap-2 mt-3 items-center"><GoStack /> Rank {object.display_rank} out of 1000 College Directory</p>
          </div>
          
        </div>
      </div>
      <div className="flex gap-3">
        <div className="h-[50px] w-[50px] bg-transparent hidden md:block"></div>
        <div className="flex-1 grid grid-cols-2 md:grid-cols-5 gap-2">
            <button className="py-2 px-3 mt-3 whitespace-nowrap text-xs   border border-[var(--active-color)] text-white bg-[var(--active-color)] hover:shadow-lg hover:shadow-[var(--active-color)] font-raleway font-semibold rounded-lg transition-all duration-200 ease-in-out capitalize ">
              Apply now
            </button>
            <button className="py-2 px-3 mt-3 whitespace-nowrap text-xs  border border-[var(--active-color)] text-[var(--active-color)] hover:text-white hover:bg-[var(--active-color)] hover:shadow-lg hover:shadow-[var(--active-color)] font-raleway font-semibold rounded-lg transition-all duration-200 ease-in-out capitalize ">
              Free counselling
            </button>
            <button className="py-2 px-3 mt-3 whitespace-nowrap text-xs   border border-[var(--active-color)] text-white bg-[var(--active-color)] hover:shadow-lg hover:shadow-[var(--active-color)] font-raleway font-semibold rounded-lg transition-all duration-200 ease-in-out capitalize ">
              Download brochure
            </button>
            <button className="py-2 px-3 mt-3 whitespace-nowrap text-xs  border border-[var(--active-color)] text-[var(--active-color)] hover:text-white hover:bg-[var(--active-color)] hover:shadow-lg hover:shadow-[var(--active-color)] font-raleway font-semibold rounded-lg transition-all duration-200 ease-in-out capitalize ">
              seat matric
            </button>
          </div>
      </div>

    </div>
  );
};

export default CollegeListingCard;
