import { FaLongArrowAltRight } from "react-icons/fa";
import { MdOutlineAccessTime } from "react-icons/md";
const NewsCard = ({ object }) => {
  function daysBetweenDates(startDate) {
    const currentDate = new Date();
    const start = new Date(startDate);
    const timeDifference = currentDate - start;
    const daysDifference = timeDifference / (1000 * 3600 * 24);
    return Math.floor(daysDifference);
  }
  let days = daysBetweenDates(object.date);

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

  const formattedDate = days + "days ago";

  return (
    <div className="flex group bg-[var(--medium-light-color)] rounded-lg  p-2 border-b-4 border-[var(--active-color)] hover:shadow-lg  mb-3  flex-col  gap-5 items-center">
      <div className="w-full overflow-hidden rounded-md h-[180px] ">
        <img
          src={
            "https://images.pexels.com/photos/6335/man-coffee-cup-pen.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
          }
          alt="news"
          className="h-full w-full group-hover:scale-110 transition-all duration-200 ease-in-out"
        />
      </div>
      <div>
        <div className="flex justify-between gap-1 text-sm font-semibold">
          <h3 className=" line-clamp-1 text-[var(--active-color)]">
            {object.title}
          </h3>
          <h3 className=" whitespace-nowrap text-xs text-[var(--muted-color)] flex items-center justify-center">
            <MdOutlineAccessTime />
            <span>{formattedDate}</span>
          </h3>
        </div>
        <p className="text-sm line-clamp-5 mt-2 text-[var(--muted-color)] font-sans">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum
          deserunt neque id ab explicabo blanditiis provident voluptatum qui,
          quis harum alias nam rem! Tempore ut sequi vitae dolorem, aperiam
          dignissimos? Animi facilis doloribus quasi sapiente error quas alias a
          cumque, nemo est officiis, vitae quis enim numquam? Dolores odit culpa
          quidem, nostrum earum, cumque natus ex fuga ipsum voluptate, quod
          fugiat quae? Quae, fugiat optio temporibus obcaecati cum officia
          accusamus aliquid odio aliquam dolore architecto suscipit ipsum
          doloribus sapiente autem est iusto repellat, dolorem vero odit.
          Numquam repudiandae consectetur nam laboriosam, soluta placeat
          quibusdam, eaque vitae mollitia perspiciatis necessitatibus in?
        </p>

        <button className="flex mt-1 items-center justify-center gap-1 text-xs  text-[var(--active-color)] hover:underline underline-[var(--active-color)] transition-all duration-200 ease-in-out">
          Read More <FaLongArrowAltRight />
        </button>
      </div>
    </div>
  );
};

export default NewsCard;
