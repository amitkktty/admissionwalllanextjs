"use client";
import StarRatings from "react-star-ratings";
import { GoStack } from "react-icons/go";
import { CiLocationOn } from "react-icons/ci";
import Link from "next/link";
import { MdVerified } from "react-icons/md";

const CollegeListingCard = ({ object, GridMode = false }) => {
  const image_url = process.env.NEXT_PUBLIC_IMAGE_URL;

  const coloredStars = 8 / 2;
  function removeDoubleQuotes(input) {
    if (!input) return "";
    const strInput = String(input);
    if (strInput.includes('"')) return strInput.replace(/"/g, "");
    return strInput;
  }

  return (
    <div className="relative overflow-hidden mb-3 border rounded-lg p-3">
      {/* Ribbon */}
      {/* <div className="absolute top-0 -left-4">
        <div className="relative w-32 h-32 overflow-hidden ">
          <div className="absolute w-48 h-7 bg-[#190e58c5] rotate-[-45deg] top-2 -left-14 flex items-center justify-center text-xs font-bold text-white">
            Verified
          </div>
        </div>
      </div> */}

      {/* NAAC Rating */}
      <div className="absolute top-0 right-0">
        <p className="pt-1">
          <img
            src={`/naac-rating-image/${object.naac_grade.toUpperCase()}.png`}
            alt=""
            className="h-8 md:h-10"
          />
        </p>
      </div>

      <div className="flex gap-3">
        {/* College Logo */}
        <div className=" relative">
          <img
            src={image_url + object.logo}
            alt={object.college_name}
            className="h-[50px] w-[50px] rounded-full object-contain"
          />
          <span className=" absolute top-10 left-4"><MdVerified className="text-xl text-[var(--active-color)]" /></span>
        </div>

        {/* College Details */}
        <div className="flex-1">
          <Link
            href={`college_details/${object.id + "-" + object.college_name}`}
            className="text-lg md:mr-[45px] flex items-center gap-2 hover:underline underline-[var(--active-color)] text-[var(--active-color)] font-bold"
          >
            {removeDoubleQuotes(object.college_name)} <MdVerified className="hidden" />
          </Link>
          <p className="flex items-center text-sm font-semibold mb-3 gap-1">
            <StarRatings
              rating={coloredStars}
              starRatedColor="#FFB800"
              starDimension="20px"
              starSpacing="1px"
            />
            8/10
          </p>
        </div>
      </div>
      <div className="flex gap-3">
        {!GridMode && (
          <div className="h-[50px] w-[50px] bg-transparent hidden md:block"></div>
        )}

        <div>
          <div className="flex mt-1 flex-wrap gap-2 md:gap-3 text-xs text-[var(--muted-color)]">
            <p className="flex capitalize gap-1 items-center">
              <CiLocationOn /> {object.city_name || "Coming Soon"} |
            </p>
            <p>Estd. - {object.established_year || "Coming Soon"}</p>
            <span>|</span>{" "}
            <p>
              Approved by -{" "}
              {removeDoubleQuotes(object.approved_by) || "Coming Soon"}{" "}
            </p>
            <p>
              Recognized by -{" "}
              {removeDoubleQuotes(object.recognized_by) || "Coming Soon"}
            </p>
            <span className="hidden md:block">|</span>{" "}
            <p>Type of - {object.type_of_institute}</p>
          </div>

          <div className="text-sm mt-3 font-semibold text-[var(--muted-color)]">
            <p className="flex gap-2 mt-3 items-center">
              <GoStack /> Rank {object.display_rank} out of 1000 College
              Directory
            </p>
          </div>
          <div
            className={`flex-1 grid grid-cols-2 gap-3 mt-2  ${
              !GridMode && "md:grid-cols-4"
            } `}
          >
            <button className="mt-1 py-2 whitespace-nowrap text-xs border border-[var(--active-color)] text-white bg-[var(--active-color)] hover:shadow-lg hover:shadow-[var(--active-color)] font-semibold rounded-lg transition-all duration-200 ease-in-out capitalize">
              Apply now
            </button>
            <button className="mt-1 py-2 whitespace-nowrap text-xs border border-[var(--active-color)] text-[var(--active-color)] hover:text-white hover:bg-[var(--active-color)] hover:shadow-lg hover:shadow-[var(--active-color)] font-semibold rounded-lg transition-all duration-200 ease-in-out capitalize">
              Free counselling
            </button>
            <button className="mt-1 py-2 whitespace-nowrap text-xs border border-[var(--active-color)] text-white bg-[var(--active-color)] hover:shadow-lg hover:shadow-[var(--active-color)] font-semibold rounded-lg transition-all duration-200 ease-in-out capitalize">
              Brochure
            </button>
            {/* <button className="mt-1 py-2 whitespace-nowrap text-xs border border-[var(--active-color)] text-[var(--active-color)] hover:text-white hover:bg-[var(--active-color)] hover:shadow-lg hover:shadow-[var(--active-color)] font-semibold rounded-lg transition-all duration-200 ease-in-out capitalize">
              Seat matrix
            </button> */}
          </div>
        </div>
      </div>
      {/* Action Buttons */}
      {/* <div className="flex gap-3">
        
      </div> */}
    </div>
  );
};

export default CollegeListingCard;
