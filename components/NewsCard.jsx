import { formatString, removeDoubleQuotes } from "@/app/helperFuncions";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { FaLongArrowAltRight } from "react-icons/fa";
import { MdOutlineAccessTime } from "react-icons/md";
const NewsCard = ({ object, className }) => {
  const image_url = process.env.NEXT_PUBLIC_IMAGE_URL;
  function daysBetweenDates(startDate) {
    const currentDate = new Date();
    const start = new Date(startDate);
    const timeDifference = currentDate - start;
    const daysDifference = timeDifference / (1000 * 3600 * 24);
    return Math.floor(daysDifference);
  }
  let days = daysBetweenDates(object.create_at);

  function calculateDaysMonthsYears(totalDays) {
    // Calculate years, months, and days from total days
    let years = Math.floor(totalDays / 365);
    let remainingDaysAfterYears = totalDays % 365;
    let months = Math.floor(remainingDaysAfterYears / 30);
    let days = remainingDaysAfterYears % 30;

    // Initialize returnString
    let returnString = "";

    // Add leading zero to months and days if they are less than 10
    if (days < 10) {
      days = "0" + days;
    }
    if (months < 10) {
      months = "0" + months;
    }

    // Construct the string based on the presence of years, months, and days
    if (years > 0) {
      returnString += `${years} years, `;
    }

    if (months > 0 || years > 0) {
      returnString += ` ${months} months`;
    }

    if (days > 0 || years > 0 || months > 0) {
      returnString += ` ${days} days`;
    }

    // Handle the case when no time has passed (totalDays is 0)
    if (totalDays <= 1) {
      if (totalDays === 0) {
        returnString = "Today";
      }
      if (totalDays === 1) {
        returnString = "Yesterday";
      }
    } else {
      returnString = `${returnString} ago`;
    }

    return returnString;
  }

  const formattedDate = days === 0 ? "Today" : days === 1 ? "Yesterday" : `${days} days ago`;

  const hasMoreThanFourWords = (text) => {
    return text.trim().split(/\s+/).length > 4;
  };
  return (
    <div
      className={cn(
        `flex bg-white relative group border rounded-lg h-[260px] ${
          hasMoreThanFourWords(removeDoubleQuotes(object.title)) && "h-[270px]"
        }  p-2 pb-7 md:pb-0  border-b-4 border-b-[var(--active-color)]   mb-3  flex-col  gap-5 items-center`,
        className
      )}
    >
      <div className="w-full overflow-hidden rounded-md aspect-[2/1] ">
        <img
          loading="lazy"
          src={
            object.cover_image
              ? image_url + "/" + object.cover_image
              : "https://images.pexels.com/photos/6335/man-coffee-cup-pen.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
          }
          alt="news"
          className="h-full w-full group-hover:scale-110 transition-all duration-200 ease-in-out"
        />
        <h3 className=" text-end max-w-fit absolute -mt-5 gap-1 whitespace-nowrap text-xs text-[var(--active-color)] font-semibold  bg-[#ffffffbe] rounded-tr-md py-[2px] px-1 flex items-center justify-end">
          <MdOutlineAccessTime />
          <span>{formattedDate}</span>
        </h3>
        <Link
          href={`/news-updates?category=${object.news_category}`}
          className=" capitalize text-end max-w-fit absolute top-2 right-2 z-10 gap-1 whitespace-nowrap text-xs text-[var(--active-color)] font-semibold  bg-[#ffffffbe] rounded-tr-md rounded-bl-md py-[2px] px-1 flex items-center justify-end"
        >
          {object.news_category}
        </Link>
      </div>
      <div>
        <Link
          href={`/news-updates-details/${
            object.id + "-" + formatString(object.title)
          }`}
          className=" hover:underline"
        >
          <h3 className="-mt-3 mb-1 text-sm font-semibold line-clamp-2 text-[var(--active-color)]">
            {object.title}
          </h3>
        </Link>

        <p className="text-sm line-clamp-2  text-[var(--muted-color)] font-sans">
          {removeDoubleQuotes(object.short_description)}
        </p>

        <div className="absolute flex justify-between  mt-1 right-2 left-2 bottom-1 ">
          <p className="text-xs">
            By:-{" "}
            <Link
              href={`/news-updates/author/${
                object.author_id +
                  "-" +
                  formatString(object.author || object.author_name) || "known"
              }`}
              className="text-[var(--active-color)] capitalize hover:font-semibold hover:underline"
            >
              {object.author || object.author_name}
            </Link>
          </p>
          <Link
            href={`/news-updates-details/${
              object.id + "-" + formatString(object.title)
            }`}
            className="flex  max-w-fit items-center  gap-1 text-xs text-[var(--active-color)] hover:underline underline-[var(--active-color)] transition-all duration-200 ease-in-out"
          >
            Read More <FaLongArrowAltRight />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
