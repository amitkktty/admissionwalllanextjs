import Link from "next/link";
import React from "react";
import { FaLongArrowAltRight } from "react-icons/fa";

const CountryFreeCounselling = async () => {
  const frontend_url = process.env.NEXT_PUBLIC_FRONTEND_URL;
  const image_url = process.env.NEXT_PUBLIC_IMAGE_URL;
  function removeDoubleQuotes(input) {
    if (!input) return "";
    const strInput = String(input);
    if (strInput.includes('"')) return strInput.replace(/"/g, "");
    return strInput;
  }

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
  const data = await fetchCountyData();
  const studyAbroadBenefits = [
    "Turn study abroad dreams into reality.",
    "Discover top universities and scholarships.",
    "Get personalized counseling and guidance.",
    "Simplify applications, essays, and visas.",
    "Prepare for interviews with confidence.",
    "Learn about funding and financial aid.",
    "Adapt to new cultures with ease.",
    "Settle into academic life smoothly.",
    "Enjoy stress-free, end-to-end support."
  ];
  
  
  if (!data) return null;

   return (
    <div className="flex flex-col md:flex-row w-full gap-5">
      <div className=" lg:w-[35%] md:w-[40%] bg-white w-full rounded-lg relative z-[1] p-3">
        <h2 className="text-lg capitalize  font-bold">
          Study in{" "}
          <span className="text-[var(--active-color)]">India & Abroad</span>
        </h2>
        <p className="text-sm font-sans">
          Discover your perfect college in India or abroad with expert guidance.
          From personalized recommendations to scholarships, visa assistance,
          and more, we simplify your journey to studying at top institutions
          worldwide.
        </p>
        <div className="mt-3">
          {data.slice(0,9).map((item, index) => (
            <Link href={`/country_details/${item.id + '-' + item.name}`} key={index} className="flex mt-2 hover:underline items-center gap-3">
              <img
                src={`${image_url + "/" + removeDoubleQuotes(item.flag)}`}
                alt={item.name}
                className="w-6 h-6 object-contain rounded-md"
              />
              <p className="text-md  font-semibold capitalize ">
                {item.name}
              </p>
            </Link>
          ))}
        </div>
        <img
          src="/Others/c-counselling-l-bg.png"
          alt="bg-img"
          className=" absolute bottom-0 right-0 z-[-1] blur-[1px]"
        />
        <img
          src="/Others/c-counselling-l.png"
          alt="bg-img"
          className=" absolute bottom-0 right-0 z-[-1] opacity-70 md:opacity-100"
        />
      </div>
      <div className="lg:w-[75%] md:w-[60%] bg-white  w-full relative p-3 pb-0 rounded-lg">
        <h2 className="text-lg capitalize  font-bold">
          <span className="text-[var(--active-color)]">
            Personalized College {' '}
          </span>
          Counseling for Your Bright Future Success
        </h2>
        <p className="text-sm  font-sans">
          Turn your dream of studying abroad into reality with our personalized
          counseling services. We help you discover the best universities,
          programs, and scholarships worldwide. From shortlisting colleges to
          navigating applications, visas, and cultural transitions, we provide
          end-to-end guidance to ensure a smooth and successful journey to your
          dream destination.
        </p>
        <ul className="mt-5">

          {
            studyAbroadBenefits.map((item, index) => (
              <li key={index} className="flex items-center mb-1 cursor-pointer hover:underline text-md font-sans font-semibold gap-2">
                <span className="text-[var(--active-color)]">
                  <FaLongArrowAltRight />
                </span>
                <span className="font-[500]  text-[var(--active-color)]">
                  {item}
                </span>
              </li>
            ))
          }
         
        </ul>
        <button className=" mt-5 mb-3   hover:bg-[var(--active-color)] rounded-lg hover:scale-95  bg-[var(--h-bg-color)] py-2 px-3 text-sm font-semibold text-white transition-all duration-200 ease-linear ">
          Free Counselling
        </button>
        <img
          src="/Others/c-counselling-r.png"
          alt="bg-img"
          className=" absolute bottom-0 hidden md:block right-0  blur md:blur-0 opacity-70 md:opacity-100"
        />
      </div>
    </div>
  );
};

export default CountryFreeCounselling;
