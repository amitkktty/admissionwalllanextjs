import { formatString, getRequest, removeDoubleQuotes } from "@/app/helperFuncions";
import Link from "next/link";

import { FaLongArrowAltRight } from "react-icons/fa";

const CountryFreeCounselling = async () => {
  const frontend_url = process.env.NEXT_PUBLIC_FRONTEND_URL;
  const image_url = process.env.NEXT_PUBLIC_IMAGE_URL;

  async function fetchCountyData(key) {
    try {
      const full_url = `${frontend_url}/api/countries/top_countries`;

      const response = await fetch(full_url, { method: "GET" });

      if (!response.ok) {
        console.error(
          `Failed to fetch country data. Status: ${response.status}`
        );
        throw new Error("Failed to fetch country data data");
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching data:", error.message);
      return null;
    }
  }
  const data = await getRequest('/location/country/top');
  const studyAbroadBenefits = [
    "Personalized university recommendations",
    "Internship & Job Assistance",
    "Scholarship & financial aid guidance",
    "Expert Mentorship & Career Coaching",
    "Global Opportunities & Networking",
  ];

  if (data.length === 0) return null;

  return (
    <div className="flex flex-col md:flex-row w-full gap-5">
      <div
        data-aos="fade-right"
        className=" lg:w-[35%] md:w-[40%] bg-white w-full rounded-lg relative z-[1] p-3"
      >
        <h2 className="text-lg capitalize  font-bold">
          Choose where you want to{" "}
          <span className="text-[var(--active-color)]">study.</span>
        </h2>
        <p className="text-sm font-sans">
          We have enabled top destinations worldwide for a limitless study.
        </p>
        <div className="mt-3">
          {data.slice(0, 9).map((item, index) => (
            <Link
              data-aos="fade-up"
              href={`/countries/${
                item?.slug
              }`}
              key={index}
              className="flex mt-2 hover:underline items-center gap-3"
            >
              <img
                loading="lazy"
                src={`${image_url + "/" + item?.flag}`}
                alt={item?.name}
                className="w-6 h-6 object-contain rounded-md"
              />
              <p className="text-md  font-semibold capitalize ">{item?.name}</p>
            </Link>
          ))}
        </div>
        <img
          loading="lazy"
          src="/Others/c-counselling-l-bg.png"
          alt="bg-img"
          className=" absolute bottom-0 right-0 z-[-1] blur-[1px]"
        />
        <img
          loading="lazy"
          src="/Others/c-counselling-l.png"
          alt="bg-img"
          className=" absolute bottom-0 right-0 z-[-1] opacity-70 md:opacity-100"
        />
      </div>
      <div
        data-aos="fade-left"
        className="lg:w-[75%] md:w-[60%] bg-white  w-full relative p-3 pb-0 rounded-lg"
      >
        <h2 className="text-lg capitalize  font-bold">
          Earn a{" "}
          <span className="text-[var(--active-color)]">career-focused </span>
          degree, not just courses.
        </h2>
        <p className="text-sm  font-sans">
          Our structured courses with top-tier colleges ensure that you get a
          job along with your degree.
        </p>
        <ul className="mt-5">
          {studyAbroadBenefits.map((item, index) => (
            <li
              key={index}
              className="flex items-center mb-1 cursor-pointer hover:underline text-md font-sans font-semibold gap-2"
            >
              <span className="text-[var(--active-color)]">
                <FaLongArrowAltRight />
              </span>
              <span className="font-[500]  text-[var(--active-color)]">
                {item}
              </span>
            </li>
          ))}
        </ul>
        <button
          data-aos="fade-up"
          data-aos-delay="100"
          className=" mt-5 mb-3   hover:bg-[var(--active-color)] rounded-lg hover:scale-95  bg-[var(--h-bg-color)] py-2 px-3 text-sm font-semibold text-white transition-all duration-200 ease-linear "
        >
          Free Counselling
        </button>
        <img
          loading="lazy"
          data-aos="fade-up"
          src="/Others/c-counselling-r.png"
          alt="bg-img"
          className=" absolute bottom-0 hidden md:block right-0  blur md:blur-0 opacity-70 md:opacity-100"
        />
      </div>
    </div>
  );
};

export default CountryFreeCounselling;
