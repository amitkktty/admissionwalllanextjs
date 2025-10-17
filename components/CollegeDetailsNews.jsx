import { formatString, removeDoubleQuotes } from "@/app/helperFuncions";
import Link from "next/link";
import { IoIosTimer } from "react-icons/io";

const CollegeDetailsNews = ({ object }) => {
  const image_url = process.env.NEXT_PUBLIC_IMAGE_URL;
  const formatDateTime = (inputDate) => {
    if (!inputDate) {
      console.error("Input date is empty or undefined");
      return null;
    }
  
    // Normalize input (replace space with 'T' if needed)
    const normalizedDate = inputDate.includes(" ") ? inputDate.replace(" ", "T") : inputDate;
  
    // Try to create a Date object
    const date = new Date(normalizedDate);
  
    // Check if the date is valid
    if (isNaN(date.getTime())) {
      console.error("Invalid date format:", inputDate);
      return null;
    }
  
    // Extract values
    const day = date.getDate();
    const month = date.toLocaleString("en-US", { month: "short" }); // e.g., Mar
    const year = date.getFullYear();
  
    let hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12; // Convert 24-hour to 12-hour format
  
    return `${day} ${month} ${year} | ${hours}:${minutes} ${ampm}`;
  };

  return (
    <>
      {object.map((item, index) => (
        <Link
          key={index}
          href={`/news/${
            item.id + "-" + formatString(item.title)
          }`}
        >
          <div className=" hover:bg-white transition-all duration-200 ease-in-out cursor-pointer pt-2">
            <div className="flex gap-2 px-2">
              {item.cover_image && (
                <img
                  loading="lazy"
                  src={image_url + '/'+ removeDoubleQuotes(item.cover_image)}
                  alt={removeDoubleQuotes(item.title)}
                  className="size-12 rounded-lg bg-[var(--active-color)] "
                />
              )}
              <div>
                <h4 className=" leading-4 line-clamp-2  text-xs mb-1">{removeDoubleQuotes(item.title)}</h4>
             
                  <p className="flex items-center whitespace-nowrap gap-1 text-xs text-[var(--muted-color)]">
                    <IoIosTimer />{" "}
                    <span>
                      {formatDateTime(
                        item.user_data_time?item.user_data_time : item.create_at
                      )}
                    </span>
                  </p>
              
              </div>
            </div>
            {object.length - 1 > index && <hr className="mt-2" />}
          </div>
        </Link>
      ))}
    </>
  );
};

export default CollegeDetailsNews;
