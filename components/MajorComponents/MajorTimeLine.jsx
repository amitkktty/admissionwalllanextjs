import React from "react";
import SmButton from "../SmButton";

const MajorTimeLine = ({object}) => {
  


  return (
    <div className="flex my-6 flex-col w-full md:flex-row relative md:justify-between items-center">
      {object.map((item, index) => (
        <div data-aos='fade-up' key={index} className="flex relative mb-3 md:mb-0 cursor-pointer w-full justify-between md:flex-col group items-center ">
          <div className={`outet-timeline md:mt-0 z-10 transform translate-y-0 md:group-hover:animate-bounce relative bg-[var(--light-color)] group-hover:bg-[var(--active-color)] md:group-hover:bg-[var(--light-color)] w-fit p-2 rounded-full flex items-center justify-center`}>
            <span className="bg-white px-4 py-[8px] rounded-full text-xl font-bold text-[var(--active-color)] ">
              {index +1}
            </span>
          </div>
          <span className="md:mt-5 z-10"><SmButton object={item} className={'group-hover:bg-[var(--active-color)] text-[var(--active-color)] group-hover:text-white border border-[var(--active-color)]'} /></span>
          <div className=" absolute group-hover:bg-[var(--active-color)] md:hidden h-1 z-0 w-full bg-[var(--light-color)] top-1/2 left-0 md:w-1 md:h-full md:top-0 md:left-1/2 md:transform md:-translate-x-1/2"></div>
        </div>
      ))}
        <div data-aos='fade-up' className="absolute left-5 top-0  md:top-[20%] z-0 md:left-[8%] md:h-5 md:w-[85%] h-[95%] w-5 bg-[var(--active-color)] rounded-full border-2 border-[var(--light-color)] "></div>
      </div>
  );
};

export default MajorTimeLine;
