import React from "react";

const PopularCity = ({ object }) => {
  return (
    // <div className="bg-white shadow-lg hover:shadow-none my-3  cursor-pointer transition-all duration-200 ease-in-out border flex gap-5 justify-center items-center flex-col py-3 px-5 rounded-lg">
    //   <img src="./popular-city/pune.png" alt="city" className=" h-[70px] w-[80px]" />
    //   <p className="text-md text-[var(active-color)] font-sans font-semibold">{object.name}</p>
    // </div>
    <div className="flex cursor-pointer items-center flex-col w-[155px] rounded-[16px] border   shadow-md  py-5 ">
      <img src={`/popular-city/${object.img}`} alt={object.name} className=" w-[80px]" />
      <h6 className="text-center mt-2  text-[1rem] font-[500] ">{object.name}</h6>
    </div>
  );
};

export default PopularCity;
