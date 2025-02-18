import Link from "next/link";
import { FaStar } from "react-icons/fa";
import { IoIosTimer } from "react-icons/io";

const CollegeReviews = ({ object }) => {
 
  return (
    <div data-aos='fade-up' className="bg-[var(--college-card-bg-color)] border p-2 overflow-hidden rounded-lg relative">
      <div className="flex justify-between items-center">
        <div className="flex gap-2 items-center">
          <img loading="lazy"
            src="/college-section/college-pic.png"
            alt="user"
            className="h-12 w-12 rounded-lg"
          />
          <div>
            <h3 className=" font-raleway font-bold">{object.name}</h3>
            <p className="flex items-center whitespace-nowrap gap-1 text-sm text-[var(--muted-color)]">
              <IoIosTimer />{" "}
              <span>
                {object.date} | {object.time}
              </span>
            </p>
          </div>
        </div>
        <div>
          <p className="py-1 px-3 -mt-5 bg-[var(--active-color)] rounded-lg text-sm text-white font-semibold flex gap-1 items-center">
            <FaStar className="text-yellow-400" />
            {object.rating}
          </p>
        </div>
      </div>

      <div className={`mt-3 `}>
        <p className=" text-sm ">
          Lorem Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque,
          deserunt tempore. Similique numquam delectus debitis mollitia, quasi
          non id sapiente iste quisquam voluptatum quidem consequatur, earum
          voluptatem praesentium rem laborum odit distinctio iusto molestias
          eum, adipisci ex sint ullam. Ut ab vero officiis, dolor voluptatum
          nesciunt odit perferendis suscipit quae? A praesentium sequi esse amet
          ipsum<span>..... </span><Link href={`/review_details/${object.name}`} className="font-semibold text-sm underline text-[var(--active-color)]">Read More</Link>
        </p>
      
      </div>
   
    </div>
  );
};

export default CollegeReviews;
