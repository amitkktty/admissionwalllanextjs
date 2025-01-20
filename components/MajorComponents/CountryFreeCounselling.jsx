import React from "react";
import { FaLongArrowAltRight } from "react-icons/fa";

const CountryFreeCounselling = () => {
  const country = [
    {
      name: "Canada",
      flag: "https://flagsapi.com/CA/flat/64.png",
    },
    {
      name: "United States",
      flag: "https://flagsapi.com/US/flat/64.png",
    },
    {
      name: "United Kingdom",
      flag: "https://flagsapi.com/GB/flat/64.png",
    },
    {
      name: "Australia",
      flag: "https://flagsapi.com/AU/flat/64.png",
    },
    {
      name: "New Zealand",
      flag: "https://flagsapi.com/NZ/flat/64.png",
    },
    {
      name: "Germany",
      flag: "https://flagsapi.com/DE/flat/64.png",
    },
    {
      name: "France",
      flag: "https://flagsapi.com/FR/flat/64.png",
    },
  ];
  return (
    <div className="flex flex-col md:flex-row w-full gap-5">
      <div className=" lg:w-[35%] md:w-[40%] w-full shadow-md bg-transparent relative z-[1] pb-5 p-3">
        <h2 className="text-lg capitalize mb-2 font-raleway font-bold">
          <span className="border-b-2 border-black">Lorem ipsum</span> dolor
          sit.
        </h2>
        <p className="text-sm text-[var(--muted-color)] font-sans font-semibold">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse numquam
          sequi atque error labore? Itaque placeat accusantium fugit voluptas
          voluptate nesciunt
        </p>
        <div className="mt-3">
          {country.map((item, index) => (
            <div key={index} className="flex mt-2 items-center gap-3">
              <img
                src={item.flag}
                alt={item.name}
                className="w-6 h-6 rounded-md"
              />
              <p className="text-md font-raleway font-semibold capitalize ">
                {item.name}
              </p>
            </div>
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
      <div className="lg:w-[75%] md:w-[60%] w-full shadow-md relative bg-transparent p-3 rounded-md">
        <h2 className="text-2xl capitalize mb-2 font-raleway font-bold">
          <span className="border-black">
            Lorem ipsum dolor sit amet consectetur adipisicing.
          </span>
        </h2>
        <p className="text-sm text-[var(--muted-color)] font-sans font-semibold">
          Lorem ipsum dolor Lorem ipsum dolor sit amet. sit amet consectetur
          adipisicing elit. Esse numquam sequi atque error labore? Lorem ipsum
          dolor sit amet consectetur, adipisicing elit. Delectus sequi porro,
          sapiente laborum est molestiae blanditiis voluptates! Labore, error
          quisquam. Itaque placeat accusantium fugit voluptas voluptate nesciunt
        </p>
        <ul className="mt-5">
          <li className="flex cursor-pointer items-center group text-md font-sans font-semibold gap-2">
            <span className="text-[var(--active-color)]">
              <FaLongArrowAltRight />
            </span>
            <span className="group-hover:underline font-[400]  decoration-[var(--active-color)] underline-offset-2 transition-all duration-200 ease-in-out text-[var(--active-color)]">
              Lorem ipsum dolor sit amet.
            </span>
          </li>
          <li className="flex cursor-pointer items-center group text-md font-sans font-semibold gap-2">
            <span className="text-[var(--active-color)]">
              <FaLongArrowAltRight />
            </span>
            <span className="group-hover:underline font-[400]  decoration-[var(--active-color)] underline-offset-2 transition-all duration-200 ease-in-out text-[var(--active-color)]">
              Lorem ipsum dolor sit amet.
            </span>
          </li>
          <li className="flex cursor-pointer items-center group text-md font-sans font-semibold gap-2">
            <span className="text-[var(--active-color)]">
              <FaLongArrowAltRight />
            </span>
            <span className="group-hover:underline font-[400]  decoration-[var(--active-color)] underline-offset-2 transition-all duration-200 ease-in-out text-[var(--active-color)]">
              Lorem ipsum dolor sit amet.
            </span>
          </li>
          <li className="flex cursor-pointer items-center group text-md font-sans font-semibold gap-2">
            <span className="text-[var(--active-color)]">
              <FaLongArrowAltRight />
            </span>
            <span className="group-hover:underline font-[400]  decoration-[var(--active-color)] underline-offset-2 transition-all duration-200 ease-in-out text-[var(--active-color)]">
              Lorem ipsum dolor sit amet.
            </span>
          </li>
          <li className="flex cursor-pointer items-center group text-md font-sans font-semibold gap-2">
            <span className="text-[var(--active-color)]">
              <FaLongArrowAltRight />
            </span>
            <span className="group-hover:underline font-[400]  decoration-[var(--active-color)] underline-offset-2 transition-all duration-200 ease-in-out text-[var(--active-color)]">
              Lorem ipsum dolor sit amet.
            </span>
          </li>
          
        </ul>
        <button className=" mt-5   hover:bg-[var(--active-color)] rounded-lg hover:scale-95  bg-[var(--h-bg-color)] py-2 px-3 text-sm font-semibold text-white transition-all duration-200 ease-linear ">
          Free Counselling
        </button>
        <div className="mt-12 opacity-0"> sfhdg</div>
        <img
          src="/Others/c-counselling-r.png"
          alt="bg-img"
          className=" absolute bottom-0 right-0 z-[-1] blur md:blur-0 opacity-70 md:opacity-100"
        />
      </div>
    </div>
  );
};

export default CountryFreeCounselling;
