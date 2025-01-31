"use client";

import useAppStore from "@/Store/useAppStore";
import { useEffect } from "react";

const DetailsTabs = ({object,active}) => {
  
  const {tabActiveTab,setTabActiveTab}  = useAppStore();
  useEffect(()=>{
    if (!active) {
      setTabActiveTab(object[0]);
    }else{
      setTabActiveTab(active);
    }
  },[])
  
  return (
    <div className="bg-[var(--college-card-bg-color)] sticky top-[55px] md:top-[93px] z-[11] pt-2">
      <div className=" both-side-padding !container  mx-auto ">
        <ul className="flex overflow-x-auto hide-scroll gap-2">
          {object.map((tab, index) => (
            <li
              onClick={() => setTabActiveTab(tab)}
              key={index}
              className={`  px-3 cursor-pointer whitespace-nowrap relative before:absolute before:bottom-0 before:left-0 before:h-[2px] before:bg-[var(--active-color)]  before:w-0 before:transition-all before:duration-300 before:ease-in-out text-sm ${
                tabActiveTab === tab
                  ? "text--[var(--active-color)] border-b-2 border-[var(--active-color)]"
                  : "hover:before:w-full"
              }`}
            >
              {tab}
            </li>
          ))}
        </ul>
      </div>
      <hr />
    </div>
  );
};

export default DetailsTabs;
