import { formatString } from "@/app/helperFuncions";
import Link from "next/link";
import { IoIosTimer } from "react-icons/io";

const CollegeDetailsNews = ({ object }) => {
  return (
    <>
      {object.map((item, index) => (
        <Link
        
          key={index}
          href={`/news_updates_details/${item.id + "-" + formatString(item.title)}`}
        >
          <div className=" hover:bg-white transition-all duration-200 ease-in-out cursor-pointer pt-2">
            <div className="flex gap-2 px-2">
              {item.img && (
                <img loading="lazy"
                  src="https://images.shiksha.com/mediadata/images/articles/1737698897phpU460OY.jpeg "
                  alt=""
                  className="size-12 rounded-lg"
                />
              )}
              <div>
                <h4 className=" leading-4  text-xs mb-1">
                  {item.title}
                </h4>
                <p className="flex items-center whitespace-nowrap gap-1 text-xs text-[var(--muted-color)]">
                  <IoIosTimer />{" "}
                  <span>
                    {item.date} | {item.time}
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
