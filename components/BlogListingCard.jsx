import Link from "next/link";
import { Badge } from "./ui/badge";
import { formatString } from "@/app/helperFuncions";

const BlogListingCard = ({ object }) => {
  const formattedDate = object.date;

  return (
    <div className=" rounded-lg overflow-hidden border hover:shadow-md transition-all duration-200 ease-in-out bg-white">
      <div className=" relative">
        <img loading="lazy"
          src={
            "https://images.pexels.com/photos/28271638/pexels-photo-28271638/free-photo-of-a-desert-landscape-with-mountains-in-the-background.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load"
          }
          alt={object.title}
          width={150}
          height={150}
          className="w-full h-48 object-cover"
        />
        <Badge className="absolute bottom-1 left-1 border bg-[var(--active-color)] hover:bg-[var(--active-color)] rounded-full text-[10px] px-2">
          {object.tag}
        </Badge>
      </div>
      <div className="px-3 pt-1 pb-3">
        <h2 className="font-bold text-lg mb-2 line-clamp-1 text-gray-800">{object.title}</h2>
        <p className="text-gray-600 text-sm mb-4 ">
          <span className="line-clamp-3">{object.desc}</span>
          <Link href={`/blog/${object.id+'-'+formatString(object.title)}`} className=" capitalize underline text-sm text-[var(--active-color)] font-semibold">
            read more
          </Link>
        </p>
        <div className="flex items-center text-gray-500 text-xs">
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
          <span>{formattedDate}</span>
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
          <span>{object.time}</span>
        </div>
      </div>
    </div>
  );
};

export default BlogListingCard;
