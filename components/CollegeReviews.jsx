import { formatString } from "@/app/helperFuncions";
import Link from "next/link";
import { FaStar } from "react-icons/fa";
import { IoIosTimer } from "react-icons/io";

const CollegeReviews = ({ object }) => {

  function daysBetweenDates(startDate) {
    const currentDate = new Date();
    const start = new Date(startDate);
    const timeDifference = currentDate - start;
    const daysDifference = timeDifference / (1000 * 3600 * 24);
    return Math.floor(daysDifference);
  }

  // {
  //   id: 1,
  //   img: "https://example.com/review1.jpg",
  //   name: "Aman Kumar",
  //   date: "12 March 2024",
  //   time: "10:30 AM",
  //   rating: 4.5,
  //   category: "Academics",
  //   branch: "Computer Science Engineering",
  //   course: "B.Tech",
  //   desc: "The academic curriculum is well-structured and focuses on practical learning. The professors are supportive and knowledgeable.",
  // },
 
  return (
    <div data-aos='fade-up' className="bg-white p-2 overflow-hidden rounded-md relative">
      <div className="flex justify-between items-center">
        <div className="flex gap-2 items-center">
          <img loading="lazy"
            src="/college-section/college-pic.png"
            alt="user"
            className=" size-12 rounded-full"
          />
          <div>
            <h3 className=" font-raleway font-bold"><Link href={`/write-review?id=${object.id+'-'+formatString(object.name)}`} className="hover:underline">
            {object.name}
            </Link>
              <Link href={`/write-review?branch=${object.branch}`} className="text-xs font-normal hover:underline ml-1 text-[var(--active-color)]">{object.branch}</Link>
            </h3>
            <p className="flex -mt-1 items-center whitespace-nowrap gap-1 text-sm text-[var(--muted-color)]">
              <IoIosTimer />{" "}
              <span>
                {daysBetweenDates(object.date)+ ' days'}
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

      <div className={`mt-1 `}>
        <p className=" text-sm ">
          Lorem Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque,
          deserunt tempore. Similique numquam delectus debitis mollitia, quasi
          non id sapiente iste quisquam voluptatum quidem consequatur, earum
          voluptatem praesentium rem laborum odit distinctio iusto molestias
          eum, adipisci ex sint ullam. Ut ab vero officiis, dolor voluptatum
          nesciunt odit perferendis suscipit quae? A praesentium sequi esse amet
          ipsum<span>..... </span><Link href={`/write-review?id=${object.id+'-'+formatString(object.name)}`} className="font-semibold text-sm underline text-[var(--active-color)]">Read More</Link>
        </p>
      
      </div>
   
    </div>
  );
};

export default CollegeReviews;
