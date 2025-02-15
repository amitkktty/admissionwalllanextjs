import { FaStar } from "react-icons/fa";

const CollegeFeaturesCard = ({ object }) => {
  return (
   
      <div data-aos='fade-right' className="flex flex-1 flex-col py-4 px-5 justify-center items-center shadow-md rounded-lg bg-[var(--college-card-bg-color)]">
        <p className="text-[var(--muted-color)] text-lg mb-1 font-[400]">
          {object.name}
        </p>
        <p className="flex font-semibold items-center gap-2">
          <FaStar className="text-yellow-500" />
          <span className=" text-[var(--active-color)] font-raleway">
            {object.rating}/5
          </span>
        </p>
      </div>
   
  );
};

export default CollegeFeaturesCard;
