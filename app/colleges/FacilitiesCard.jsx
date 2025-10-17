import React from "react";

const FacilitiesCard = ({ object }) => {
  return (
    <div className="mt-3 flex gap-4 flex-wrap items-center justify-start">
      {
        object?.map((item,index)=>
          <div key={index} className="flex items-center gap-3 p-2 flex-1 md:last:flex-grow-0 min-w-fit text-sm  bg-white rounded-md shadow-sm  transition-all ease-in-out duration-200 cursor-pointer ">
            <img className=" size-10" src={item.icon} alt={item.name} loading="lazy" />
            <h3 className=" whitespace-nowrap" >{item.name}</h3>
          </div>)
      }
    </div>
  );
};

export default FacilitiesCard;
