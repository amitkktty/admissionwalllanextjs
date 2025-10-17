import { BsPinFill } from "react-icons/bs";
import { FaStar } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { MdKeyboardArrowRight, MdOutlineFileDownload } from "react-icons/md";

const PopularCollegeCard = ({ object }) => {
  const image_url = process.env.NEXT_PUBLIC_IMAGE_URL;
  
  return (
    <div data-aos='fade-up' className="w-full py-3 border-b ">
      <div className="flex justify-between px-2 gap-8">
        <div className="flex gap-2">
          <img loading="lazy"
            src="/college-section/college logo.png"
            alt=""
            className="h-[50px] w-[50px] object-cover rounded-full"
          />
          <div>
            <div className="flex mb-2 md:mb-0">
            <h2 className="text-lg font-raleway font-bold  capitalize">
              {object.name}
            </h2>
            <div className="md:hidden">
          <p className="flex font-bold font-raleway text-lg gap-1 justify-end items-center">
            <FaStar className="text-yellow-500 text-md" />
            {object.rating}/5
          </p>
          <p className="text-sm whitespace-nowrap text-end font-semibold text-[var(--muted-color)]">
            {object.reviews} Reviews
          </p>
        </div>
            </div>
            <p className="text-sm text-[var(--muted-color)]">{object.desc}</p>
            <div className="flex gap-3 text-sm mt-3">
              <span className="flex gap-1 items-center">
                <FaLocationDot /> {object.location}
              </span>
              <span className="flex gap-1 items-center">
                <BsPinFill /> Estd. {object.estd}
              </span>
            </div>
            <div className=" whitespace-nowrap mt-3">
              <div className="flex gap-3 text-[var(--active-color)] ">
                <button className="shadow-md hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] flex gap-2 items-center rounded-full px-3 text-xs font-semibold border py-1">
                  View Details{" "}
                  <span className="text-sm">
                    <MdKeyboardArrowRight />
                  </span>
                </button>
                <button className="shadow-md hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] flex gap-2 items-center rounded-full px-3 text-xs font-semibold border py-1">
                  Download Brochure{" "}
                  <span className="text-sm">
                    <MdOutlineFileDownload />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className=" pr-3 hidden md:block ">
          <p className="flex font-bold font-raleway text-lg gap-1 justify-end items-center">
            <FaStar className="text-yellow-500 text-md" />
            {object.rating}/5
          </p>
          <p className="text-sm whitespace-nowrap text-end font-semibold text-[var(--muted-color)]">
            {object.reviews} Reviews
          </p>
        </div>
      </div>
    </div>
  );
};

export default PopularCollegeCard;
