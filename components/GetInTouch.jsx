import React from "react";
import GetInTouchFrom from "./GetInTouchFrom";
import { FaApple } from "react-icons/fa";
import { GrAndroid } from "react-icons/gr";

const GetInTouch = () => {
  return (
    <div className="flex flex-col md:flex-row gap-3 justify-between  mx-auto">
      <div className="md:py-5">
        <h2 className=" font-raleway text-center md:text-start text-3xl md:text-5xl font-bold">
          Get in touch with our expert counsellors.
        </h2>
        <div className="flex mt-5 items-center gap-2">
                  <div className=" bg-[#ffffff21] hover:bg-transparent text-white rounded-lg w-fit font-semibold py-2 px-3 border flex items-center gap-2 cursor-pointer transition-all duration-200 ease-in-out">
                    <GrAndroid className="text-2xl" />{" "}
                    <p className="text-xs font-raleway">
                      Download on the
                      <br />
                      <span>Play Store</span>
                    </p>
                  </div>
                  <div className="bg-[#ffffff21] hover:bg-transparent text-white rounded-lg w-fit font-semibold py-2 px-3 border flex items-center gap-2 cursor-pointer transition-all duration-200 ease-in-out">
                    <FaApple className="text-2xl" />{" "}
                    <p className="text-xs font-raleway">
                      Download on the
                      <br />
                      <span>Play Store</span>
                    </p>
                  </div>
                </div>
      </div>
      <div>
        <div className="relative md:-mt-[50px] border-gray-800 bg-gray-800 border-[8px] md:rounded-t-xl rounded-lg ">
          <div className="rounded-lg overflow-hidden  bg-white ">
            <GetInTouchFrom />
          </div>
        </div>
        <div className="relative md:block hidden mx-auto bg-gray-900 rounded-b-xl rounded-t-sm h-[17px] max-w-[351px] md:h-[21px] md:max-w-[597px]">
          <div className="absolute left-1/2 top-0 -translate-x-1/2 rounded-b-xl w-[56px] h-[5px] md:w-[96px] md:h-[8px] bg-gray-800"></div>
        </div>
      </div>
    </div>
  );
};

export default GetInTouch;
