import Link from "next/link";
import { Badge } from "./ui/badge";
import { formatString } from "@/app/helperFuncions";
import { BiSolidLike } from "react-icons/bi";

const formatDateTime = (dateTimeString) => {
  // Check if the input is "0000-00-00 00:00:00"
  if (dateTimeString === "0000-00-00 00:00:00") {
    // Get the current date and time
    dateTimeString = new Date().toISOString().slice(0, 19).replace("T", " ");
  }

  const date = new Date(dateTimeString); // Convert to Date object

  // Extract date in the format "YYYY-MM-DD"
  const formattedDate = date.toISOString().split("T")[0]; // Example: "2025-04-03"

  // Extract time and convert to 12-hour format
  let hours = date.getHours();
  let minutes = date.getMinutes();
  let ampm = hours >= 12 ? "PM" : "AM";

  // Convert to 12-hour format
  hours = hours % 12;
  hours = hours ? hours : 12; // Handle 12 AM/PM case
  minutes = minutes < 10 ? "0" + minutes : minutes; // Add leading zero if minutes are less than 10

  const formattedTime = `${hours}:${minutes} ${ampm}`; // Example: "11:11 AM"

  return {
    date: formattedDate,
    time: formattedTime,
  };
};
const BlogListingCard = ({ object }) => {
  const image_url = process.env.NEXT_PUBLIC_IMAGE_URL;
  const { date, time } = formatDateTime(object.publish_date);

  return (
    <div className=" rounded-lg relative pb-5 overflow-hidden border hover:shadow-md transition-all duration-200 ease-in-out bg-white">
      <div className=" relative">
        <img
          loading="lazy"
          src={
            object.blog_image
              ? image_url + "/" + object.blog_image
              : "https://images.pexels.com/photos/28271638/pexels-photo-28271638/free-photo-of-a-desert-landscape-with-mountains-in-the-background.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load"
          }
          alt={object.title}
          width={150}
          height={150}
          className="w-full h-48 object-cover"
        />
        <Badge className="absolute bottom-1 left-1 border bg-[var(--active-color)] hover:bg-[var(--active-color)] rounded-full text-[10px] px-2">
          {object.name}
        </Badge>
      </div>
      <div className="px-3 pt-1 pb-3">
        <h2 className="font-semibold text-lg mb-2 line-clamp-2 text-gray-800">
          {object.title}
        </h2>
        <p className="text-gray-600 text-sm mb-4 ">
          <span
            className="line-clamp-3 "
            dangerouslySetInnerHTML={{ __html: object.description }}
          />

          <Link
            href={`/blogs/${object.id + "-" + formatString(object.title)}`}
            className=" capitalize underline text-sm text-[var(--active-color)] font-semibold"
          >
            read more
          </Link>
        </p>

        <div className=" absolute right-2 left-2 bottom-2 flex justify-between items-center">
          <div className="flex  items-center text-gray-500 text-xs">
            <svg
              className="w-4 h-4 mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              ></path>
            </svg>
            <span>{date}</span>
            <svg
              className="w-4 h-4 ml-3 mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              ></path>
            </svg>
            <span>{time}</span>
          </div>
          <div className="flex gap-2 text-[var(--active-color)] items-center">
            <BiSolidLike className="  text-lg" />
            <span className=" font-semibold">{object.likes}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogListingCard;
