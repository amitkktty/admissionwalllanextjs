import Link from "next/link";
import React from "react";
import { IoIosCloseCircleOutline } from "react-icons/io";

const NormalDropDown = ({ object, menuOpen, refEle }) => {
  return (
    <div
      ref={refEle}
      className="fixed px-2 pb-2 md:top-[85px] text-white text-lg md:text-sm  pt-2 rounded-lg top-0 md:right-24 w-full md:w-fit md:transform md:translate-x-[-50%] bg-[var(--active-color)] "
    >
      <div className="flex  justify-end">
        <button
          className=" text-[white]   top-0 right-0  md:hidden text-5xl  "
          onClick={() => menuOpen(false)}
        >
          <IoIosCloseCircleOutline />
        </button>
      </div>
      <span className="mt-10">
        {object.map((item, index) => (
          <Link href={item.url} key={index} onClick={() => menuOpen(false)}>
            <p
              className={`py-1 px-3 mb-1 whitespace-nowrap rounded-md   hover:bg-[white] bg-[#ffffff1c] hover:text-[var(--active-color)] cursor-pointer  transition-all duration-200 ease-in `}
            >
              {item.label}
            </p>
          </Link>
        ))}
      </span>
    </div>
  );
};

export default NormalDropDown;
